import { Component, inject, signal } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { SuppEstimationService } from './supp-estimation.service';
import { HEADER_KEYS, LABOUR_KEYS, PART_KEYS, SAMPLE, SuppEstimationRequest } from './claim.model';

@Component({
  selector: 'app-kia-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './kia-form.component.html',
  styleUrl: './kia-form.component.css',
})
export class KiaFormComponent {
  private fb = inject(FormBuilder);
  private api = inject(SuppEstimationService);

  headerKeys = HEADER_KEYS;
  labourKeys = LABOUR_KEYS;
  partKeys = PART_KEYS;

  loading = signal(false);
  status = signal<string>('');
  responseBody = signal<string>('');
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

  private row(keys: readonly string[], values: Record<string, string> = {}): FormGroup {
    const g: Record<string, string[]> = {};
    keys.forEach(k => (g[k] = [values[k] ?? '']));
    return this.fb.group(g);
  }

  private buildForm(d: SuppEstimationRequest): FormGroup {
    const header: Record<string, string[]> = {};
    HEADER_KEYS.forEach(k => (header[k] = [(d as any)[k] ?? '']));
    return this.fb.group({
      ...header,
      LabourDetails: this.fb.array(d.LabourDetails.map(l => this.row(LABOUR_KEYS, l as any))),
      PartsDetails: this.fb.array(d.PartsDetails.map(p => this.row(PART_KEYS, p as any))),
    });
  }
  

  addLabour() { this.labourDetails.push(this.row(LABOUR_KEYS)); }
  removeLabour(i: number) { this.labourDetails.removeAt(i); }
  addPart() { this.partsDetails.push(this.row(PART_KEYS)); }
  removePart(i: number) { this.partsDetails.removeAt(i); }

  loadSample() { this.form = this.buildForm(SAMPLE); this.clearResult(); }
  reset() {
    this.form = this.buildForm({ LabourDetails: [], PartsDetails: [] } as unknown as SuppEstimationRequest);
    this.clearResult();
  }

  private clearResult() { this.status.set(''); this.responseBody.set(''); this.isError.set(false); }

  submit() {
    this.clearResult();
    this.loading.set(true);
    this.api.submit(this.form.getRawValue() as SuppEstimationRequest).subscribe({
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
applyJson() {
  this.importError.set('');
  let parsed: any;
  try { parsed = JSON.parse(this.importText()); }
  catch (e: any) { this.importError.set('Invalid JSON: ' + e.message); return; }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    this.importError.set('JSON must be an object { ... }'); return;
  }
  const str = (v: unknown) => (v === null || v === undefined ? '' : String(v));
  const pick = (src: any, keys: readonly string[]) => {
    const o: any = {}; keys.forEach(k => (o[k] = str(src?.[k]))); return o;
  };
  const data: any = pick(parsed, HEADER_KEYS);
  data.LabourDetails = (parsed.LabourDetails ?? []).map((r: any) => pick(r, LABOUR_KEYS));
  data.PartsDetails  = (parsed.PartsDetails  ?? []).map((r: any) => pick(r, PART_KEYS));

  this.form = this.buildForm(data);   // stamps every field and rebuilds the rows
  this.clearResult();
  this.importOpen.set(false);
  this.importText.set('');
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
  
}
