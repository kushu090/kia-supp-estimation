import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { ReDocumentUploadService } from './re-documentupload.service';
import {
  DOC_TYPES, DocState, HEADER_FIELDS, Payload, SAMPLE_HEADER,
  buildPayload, previewPayload, stripDataUrl,
} from './re-documentupload.model';

const MAX_MB = 5; // per file; base64 adds ~33% on top

@Component({
  selector: 'app-re-documentupload',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './re-documentupload.html',
  styleUrl: './re-documentupload.css',
})
export class ReDocumentupload {
  private fb = inject(FormBuilder);
  private api = inject(ReDocumentUploadService);

  docTypes = DOC_TYPES;
  headerFields = HEADER_FIELDS;
  accept = 'image/*,.pdf';
  maxMb = MAX_MB;

  docs = signal<Record<string, DocState | undefined>>({});
  fileError = signal('');

  loading = signal(false);
  status = signal('');
  responseBody = signal('');
  isError = signal(false);
  formError = signal('');
  showJson = signal(false);
  copied = signal(false);
  importOpen = signal(false);
  importText = signal('');
  importError = signal('');

  form = this.fb.nonNullable.group({
    InsClaimNo: ['', Validators.required],
  });

  get attachedCount(): number { return Object.values(this.docs()).filter(Boolean).length; }
  get payload(): Payload { return buildPayload(this.form.getRawValue(), this.docs()); }
  get previewJson(): string { return JSON.stringify(previewPayload(this.payload), null, 2); }

  // ---------- files ----------
  onFile(docKey: string, ev: Event) {
    const input = ev.target as HTMLInputElement;
    const file = input.files?.[0];
    this.fileError.set('');
    if (!file) return;

    if (file.size > MAX_MB * 1024 * 1024) {
      this.fileError.set(`${file.name} is larger than ${MAX_MB} MB.`);
      input.value = '';
      return;
    }

    const def = DOC_TYPES.find(d => d.key === docKey)!.defaultDefinition;
    const reader = new FileReader();
    reader.onload = () => {
      const content = stripDataUrl(reader.result as string);
      const prev = this.docs()[docKey];
      this.docs.update(m => ({
        ...m,
        [docKey]: {
          definition: prev?.definition || def,
          fileName: file.name,
          content,
          sizeKb: Math.round(file.size / 1024),
        },
      }));
      input.value = '';
    };
    reader.onerror = () => this.fileError.set(`Could not read ${file.name}.`);
    reader.readAsDataURL(file);
  }

  setDefinition(docKey: string, value: string) {
    const cur = this.docs()[docKey];
    if (!cur) return;
    this.docs.update(m => ({ ...m, [docKey]: { ...cur, definition: value } }));
  }

  removeDoc(docKey: string) {
    this.docs.update(m => ({ ...m, [docKey]: undefined }));
  }

  // ---------- actions ----------
  fillSample() { this.form.setValue(SAMPLE_HEADER); this.clearResult(); }

  reset() {
    this.form.reset();
    this.docs.set({});
    this.fileError.set('');
    this.clearResult();
  }

  private clearResult() {
    this.status.set(''); this.responseBody.set(''); this.isError.set(false); this.formError.set('');
  }

  errorFor(key: string): string {
    const c = this.form.get(key);
    return c && c.touched && c.errors?.['required'] ? 'Required' : '';
  }

  submit() {
    this.clearResult();
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    if (this.attachedCount === 0) { this.formError.set('Attach at least one document.'); return; }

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

  // ---------- Copy / Paste JSON (copies the FULL payload incl. base64) ----------
  async copyJson() {
    const text = JSON.stringify(this.payload, null, 2);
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

    const header: Record<string, string> = {};
    HEADER_FIELDS.forEach(f => (header[f.key] = str(parsed[f.key])));
    this.form.setValue(header as any);

    // null / empty Content = document not attached
    const next: Record<string, DocState | undefined> = {};
    for (const d of DOC_TYPES) {
      const content = str(parsed[`Doc${d.key}Content`]);
      if (!content) continue;
      next[d.key] = {
        definition: str(parsed[`Doc${d.key}Definition`]) || d.defaultDefinition,
        fileName: str(parsed[`Doc${d.key}FileName`]) || '(pasted)',
        content,
        sizeKb: Math.round((content.length * 3) / 4 / 1024),
      };
    }
    this.docs.set(next);
    this.clearResult();
    this.importOpen.set(false);
    this.importText.set('');
  }
}
