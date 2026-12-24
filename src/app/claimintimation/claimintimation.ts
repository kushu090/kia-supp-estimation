import { Component, inject, signal } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { ClaimIntimationService } from './claimintimation.service';
import {
  ClaimIntimationRequest, HEADER_KEYS, LABOUR_KEYS, PART_KEYS, SAMPLE, SECTIONS,
} from './claimintimation.model';

const DATE_RE = /^\d{2}\/\d{2}\/\d{4}$/;   // MM/DD/YYYY
const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/; // HH:mm

// Light validation only: required keys + date/time formats (when filled in)
const REQUIRED = ['InsPolicyNo', 'VISoFClaimNo', 'DealerCode', 'EstimateNo'];
const PATTERNS: Record<string, RegExp> = {
  IntimationDate: DATE_RE, AccidentDate: DATE_RE, DriverLicenseExpiryDate: DATE_RE,
  IntimationTime: TIME_RE, AccidentTime: TIME_RE,
};

@Component({
  selector: 'app-claimintimation',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './claimintimation.html',
  styleUrl: './claimintimation.css',
})
export class Claimintimation {
  private fb = inject(FormBuilder);
  private api = inject(ClaimIntimationService);

  sections = SECTIONS;
  labourKeys = LABOUR_KEYS;
  partKeys = PART_KEYS;

  loading = signal(false);
  status = signal('');
  responseBody = signal('');
  isError = signal(false);
  showJson = signal(false);
  copied = signal(false);
  importOpen = signal(false);
  importText = signal('');
  importError = signal('');

  form: FormGroup = this.buildForm(SAMPLE);

  get labourDetails(): FormArray { return this.form.get('LabourDetails') as FormArray; }
  get partsDetails(): FormArray { return this.form.get('PartsDetails') as FormArray; }
  get payloadJson(): string { return JSON.stringify(this.form.getRawValue(), null, 2); }

  // ---------- form building ----------
  private row(keys: string[], values: Record<string, any> = {}): FormGroup {
    const g: Record<string, any> = {};
    keys.forEach(k => (g[k] = [values[k] ?? '']));
    return this.fb.group(g);
  }

  private buildForm(d: Partial<ClaimIntimationRequest>): FormGroup {
    const header: Record<string, any> = {};
    HEADER_KEYS.forEach(k => {
      const validators = [];
      if (REQUIRED.includes(k)) validators.push(Validators.required);
      if (PATTERNS[k]) validators.push(Validators.pattern(PATTERNS[k]));
      header[k] = [d[k] ?? '', validators];
    });
    return this.fb.group({
      ...header,
      LabourDetails: this.fb.array((d.LabourDetails ?? []).map(l => this.row(LABOUR_KEYS, l))),
      PartsDetails: this.fb.array((d.PartsDetails ?? []).map(p => this.row(PART_KEYS, p))),
    });
  }

  errorFor(key: string): string {
    const c = this.form.get(key);
    if (!c || !c.touched || c.valid) return '';
    if (c.errors?.['required']) return 'Required';
    if (c.errors?.['pattern']) return 'Invalid format';
    return 'Invalid value';
  }

  // ---------- rows ----------
  addLabour() { this.labourDetails.push(this.row(LABOUR_KEYS)); }
  removeLabour(i: number) { this.labourDetails.removeAt(i); }
  addPart() { this.partsDetails.push(this.row(PART_KEYS)); }
  removePart(i: number) { this.partsDetails.removeAt(i); }

  // ---------- actions ----------
  loadSample() { this.form = this.buildForm(SAMPLE); this.clearResult(); }
  reset() { this.form = this.buildForm({}); this.clearResult(); }

  private clearResult() { this.status.set(''); this.responseBody.set(''); this.isError.set(false); }

  submit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.clearResult();
    this.loading.set(true);
    this.api.submit(this.form.getRawValue() as ClaimIntimationRequest).subscribe({
      next: res => {
        this.loading.set(false);
        this.status.set(`${res.status} ${res.statusText}`);
        this.responseBody.set(this.pretty(res.body));
      },
      error: (err: HttpErrorResponse) => {
        this.loading.set(false);
        this.isError.set(true);
        this.status.set(`${err.status} ${err.statusText}`);
        const body = typeof err.error === 'string' ? err.error : JSON.stringify(err.error ?? err.message);
        this.responseBody.set(this.pretty(body));
      },
    });
  }

  private pretty(text: string | null): string {
    if (!text) return '(empty response)';
    try { return JSON.stringify(JSON.parse(text), null, 2); } catch { return text; }
  }

  // ---------- Copy / Paste JSON ----------
  async copyJson() {
    const text = this.payloadJson;
    try { await navigator.clipboard.writeText(text); }
    catch {
      const ta = document.createElement('textarea');
      ta.value = text; document.body.appendChild(ta);
      ta.select(); document.execCommand('copy'); ta.remove();
    }
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 1500);
  }

  toggleImport() { this.importOpen.set(!this.importOpen()); this.importError.set(''); }

  async pasteFromClipboard() {
    try { this.importText.set(await navigator.clipboard.readText()); this.importError.set(''); }
    catch { this.importError.set('Clipboard access blocked. Paste manually into the box (Ctrl+V).'); }
  }

  applyJson() {
    this.importError.set('');
    let parsed: any;
    try { parsed = JSON.parse(this.importText()); }
    catch (e: any) { this.importError.set('Invalid JSON: ' + e.message); return; }
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      this.importError.set('JSON must be an object { ... }'); return;
    }
    const str = (v: unknown) => (v === null || v === undefined ? '' : String(v));
    const pick = (src: any, keys: string[]) => {
      const o: Record<string, string> = {};
      keys.forEach(k => (o[k] = str(src?.[k])));
      return o;
    };
    const data: any = pick(parsed, HEADER_KEYS);
    data.LabourDetails = (parsed.LabourDetails ?? []).map((r: any) => pick(r, LABOUR_KEYS));
    data.PartsDetails = (parsed.PartsDetails ?? []).map((r: any) => pick(r, PART_KEYS));

    this.form = this.buildForm(data);
    this.clearResult();
    this.importOpen.set(false);
    this.importText.set('');
  }
}
