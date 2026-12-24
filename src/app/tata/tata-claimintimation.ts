import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { TataClaimIntimationService } from './tata-claimintimation.service';
import { KEYS, NUMERIC_KEYS, SAMPLE, SECTIONS, buildPayload } from './tata-claimintimation.model';

const DATE_RE = /^\d{2}\/\d{2}\/\d{4}$/;                 // MM/DD/YYYY
const TIME_HM_RE = /^([01]\d|2[0-3]):[0-5]\d$/;          // HH:mm
const TIME_HMS_RE = /^([01]\d|2[0-3]):[0-5]\d:[0-5]\d$/; // HH:mm:ss
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const NUM_RE = /^-?\d+(\.\d+)?$/;

const REQUIRED = ['VISOFClaimNo', 'InsPolicyNo'];
const PATTERNS: Record<string, RegExp> = {
  IntimationDate: DATE_RE, AccidentDate: DATE_RE, EstimateDate: DATE_RE, DriverLicenseExpiryDate: DATE_RE,
  AccidentTime: TIME_HM_RE, IntimationTime: TIME_HMS_RE,
  CustomerEmailID: EMAIL_RE,
};
const MESSAGES: Record<string, string> = {
  IntimationDate: 'Use MM/DD/YYYY', AccidentDate: 'Use MM/DD/YYYY', EstimateDate: 'Use MM/DD/YYYY',
  DriverLicenseExpiryDate: 'Use MM/DD/YYYY', AccidentTime: 'Use HH:mm', IntimationTime: 'Use HH:mm:ss',
  CustomerEmailID: 'Invalid email',
};

@Component({
  selector: 'app-tata-claimintimation',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './tata-claimintimation.html',
  styleUrl: './tata-claimintimation.css',
})
export class TataClaimintimation {
  private fb = inject(FormBuilder);
  private api = inject(TataClaimIntimationService);

  sections = SECTIONS;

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

  get payload() { return buildPayload(this.form.getRawValue()); }
  get payloadJson(): string { return JSON.stringify(this.payload, null, 2); }

  private buildForm(values: Record<string, string>): FormGroup {
    const g: Record<string, any> = {};
    KEYS.forEach(k => {
      const v = [];
      if (REQUIRED.includes(k)) v.push(Validators.required);
      if (NUMERIC_KEYS.includes(k)) v.push(Validators.required, Validators.pattern(NUM_RE));
      if (PATTERNS[k]) v.push(Validators.pattern(PATTERNS[k]));
      g[k] = [values[k] ?? '', v];
    });
    return this.fb.group(g);
  }

  errorFor(key: string): string {
    const c = this.form.get(key);
    if (!c || !c.touched || c.valid) return '';
    if (c.errors?.['required']) return 'Required';
    if (NUMERIC_KEYS.includes(key)) return 'Enter a number';
    return MESSAGES[key] ?? 'Invalid value';
  }

  loadSample() { this.form = this.buildForm(SAMPLE); this.clearResult(); }
  reset() { this.form = this.buildForm({}); this.clearResult(); }

  private clearResult() { this.status.set(''); this.responseBody.set(''); this.isError.set(false); }

  submit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.clearResult();
    this.loading.set(true);
    this.api.submit(this.payload).subscribe({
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
    const values: Record<string, string> = {};
    KEYS.forEach(k => (values[k] = str(parsed[k])));
    this.form = this.buildForm(values);
    this.clearResult();
    this.importOpen.set(false);
    this.importText.set('');
  }
}
