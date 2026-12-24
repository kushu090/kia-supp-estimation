import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { ToyotaClaimIntimationService } from './toyota-claimintimation.service';
import { KEYS, SAMPLE, SECTIONS } from './toyota-claimintimation.model';

const DATE_RE = /^\d{2}-[A-Za-z]{3}-\d{4}$/;            // DD-MON-YYYY
const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/;            // HH:mm
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Light validation: a few required keys + formats (only checked when a value is entered)
const REQUIRED = ['PolicyNo', 'ClaimNo', 'VehicleNumber'];
const PATTERNS: Record<string, RegExp> = {
  AccidentDate: DATE_RE, ClaimIntimationDate: DATE_RE, IntimationDate: DATE_RE,
  AccidentTime: TIME_RE, IntimationTime: TIME_RE,
  ServiceAdvisorEmail: EMAIL_RE,
};
const MESSAGES: Record<string, string> = {
  AccidentDate: 'Use DD-MON-YYYY', ClaimIntimationDate: 'Use DD-MON-YYYY', IntimationDate: 'Use DD-MON-YYYY',
  AccidentTime: 'Use HH:mm', IntimationTime: 'Use HH:mm', ServiceAdvisorEmail: 'Invalid email',
};

@Component({
  selector: 'app-toyota-claimintimation',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './toyota-claimintimation.html',
  styleUrl: './toyota-claimintimation.css',
})
export class ToyotaClaimintimation {
  private fb = inject(FormBuilder);
  private api = inject(ToyotaClaimIntimationService);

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

  get payloadJson(): string { return JSON.stringify(this.form.getRawValue(), null, 2); }

  private buildForm(values: Record<string, string>): FormGroup {
    const g: Record<string, any> = {};
    KEYS.forEach(k => {
      const v = [];
      if (REQUIRED.includes(k)) v.push(Validators.required);
      if (PATTERNS[k]) v.push(Validators.pattern(PATTERNS[k]));
      g[k] = [values[k] ?? '', v];
    });
    return this.fb.group(g);
  }

  errorFor(key: string): string {
    const c = this.form.get(key);
    if (!c || !c.touched || c.valid) return '';
    if (c.errors?.['required']) return 'Required';
    return MESSAGES[key] ?? 'Invalid value';
  }

  loadSample() { this.form = this.buildForm(SAMPLE); this.clearResult(); }
  reset() { this.form = this.buildForm({}); this.clearResult(); }

  private clearResult() { this.status.set(''); this.responseBody.set(''); this.isError.set(false); }

  submit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.clearResult();
    this.loading.set(true);
    this.api.submit(this.form.getRawValue()).subscribe({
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
    const values: Record<string, string> = {};
    KEYS.forEach(k => (values[k] = str(parsed[k])));
    this.form = this.buildForm(values);
    this.clearResult();
    this.importOpen.set(false);
    this.importText.set('');
  }
}
