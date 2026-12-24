import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { FinalInspectionRequest, FinalInspectionService } from './finalinspection.service';

const SAMPLE: FinalInspectionRequest = {
  InsClaimNo: '1-7XYZB8D',
  InsPolicyNo: '92531997',
  VISoFClaimNo: '1-7XYZB8D',
  EstimateNo: '122325',
  InspectionRequestDate: '12/18/2019',
  InspectionRequestTime: '09:37:18',
};

@Component({
  selector: 'app-finalinspection',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './finalinspection.html',
  styleUrl: './finalinspection.css',
})
export class Finalinspection {
  private fb = inject(FormBuilder);
  private api = inject(FinalInspectionService);

  fields = [
    { key: 'InsClaimNo',             label: 'Insurance Claim No',        hint: '' },
    { key: 'InsPolicyNo',            label: 'Insurance Policy No',       hint: '' },
    { key: 'VISoFClaimNo',           label: 'VISoF Claim No',            hint: '' },
    { key: 'EstimateNo',             label: 'Estimate No',               hint: '' },
    { key: 'InspectionRequestDate',  label: 'Inspection Request Date',   hint: 'MM/DD/YYYY' },
    { key: 'InspectionRequestTime',  label: 'Inspection Request Time',   hint: 'HH:mm:ss (24h)' },
  ];

  loading = signal(false);
  status = signal('');
  responseBody = signal('');
  isError = signal(false);
  showJson = signal(false);
  copied = signal(false);
  importOpen = signal(false);
  importText = signal('');
  importError = signal('');

  form = this.fb.nonNullable.group({
    InsClaimNo:            ['', Validators.required],
    InsPolicyNo:           ['', Validators.required],
    VISoFClaimNo:          ['', Validators.required],
    EstimateNo:            ['', Validators.required],
    InspectionRequestDate: ['', [Validators.required, Validators.pattern(/^\d{2}\/\d{2}\/\d{4}$/)]],
    InspectionRequestTime: ['', [Validators.required, Validators.pattern(/^([01]\d|2[0-3]):[0-5]\d:[0-5]\d$/)]],
  });

  get payloadJson(): string { return JSON.stringify(this.form.getRawValue(), null, 2); }

  errorFor(key: string): string {
    const c = this.form.get(key);
    if (!c || !c.touched || c.valid) return '';
    if (c.errors?.['required']) return 'Required';
    if (key === 'InspectionRequestDate') return 'Use MM/DD/YYYY';
    if (key === 'InspectionRequestTime') return 'Use HH:mm:ss (24h)';
    return 'Invalid value';
  }

  loadSample() { this.form.setValue(SAMPLE); this.clearResult(); }
  reset() { this.form.reset(); this.clearResult(); }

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
    const data: any = {};
    this.fields.forEach(f => (data[f.key] = str(parsed[f.key])));
    this.form.setValue(data);
    this.clearResult();
    this.importOpen.set(false);
    this.importText.set('');
  }
}