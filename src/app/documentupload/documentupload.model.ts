export interface DocType {
  key: string;          // used to build Doc<key>Definition / Doc<key>Content / Doc<key>FileName
  label: string;
  hasFileName: boolean; // Estimate has no FileName field in the API
}

// Order matches your request JSON
export const DOC_TYPES: DocType[] = [
  { key: 'Estimate',            label: 'Estimate',             hasFileName: false },
  { key: 'ClaimForm',           label: 'Claim Form',           hasFileName: true },
  { key: 'SatisfactionVoucher', label: 'Satisfaction Voucher', hasFileName: true },
  { key: 'FIR',                 label: 'FIR',                  hasFileName: true },
  { key: 'RC',                  label: 'RC',                   hasFileName: true },
  { key: 'DL',                  label: 'Driving Licence',      hasFileName: true },
  { key: 'Permit',              label: 'Permit',               hasFileName: true },
  { key: 'PreInvoice',          label: 'Pre Invoice',          hasFileName: true },
  { key: 'FinalInvoice',        label: 'Final Invoice',        hasFileName: true },
  { key: 'KYC',                 label: 'KYC',                  hasFileName: true },
  { key: 'OtherDoc1',           label: 'Other Doc 1',          hasFileName: true },
  { key: 'OtherDoc2',           label: 'Other Doc 2',          hasFileName: true },
  { key: 'OtherDoc3',           label: 'Other Doc 3',          hasFileName: true },
  { key: 'OtherDoc4',           label: 'Other Doc 4',          hasFileName: true },
];

export const HEADER_FIELDS = [
  { key: 'InsClaimNo',   label: 'Insurance Claim No' },
  { key: 'InsPolicyNo',  label: 'Insurance Policy No' },
  { key: 'VISoFClaimNo', label: 'VISoF Claim No' },
  { key: 'EstimateNo',   label: 'Estimate No' },
] as const;

export interface DocState {
  definition: string;
  fileName: string;
  content: string;      // base64 only (no "data:...;base64," prefix)
  sizeKb: number;
}

export const SAMPLE_HEADER = {
  InsClaimNo: '1-7Y35N04',
  InsPolicyNo: '92531997',
  VISoFClaimNo: 'ILGCL3001/KA-327/881',
  EstimateNo: 'T7189228',
};

/** Builds the full request body. Every key is always present ('' when no file). */
export function buildPayload(
  header: Record<string, string>,
  docs: Record<string, DocState | undefined>,
): Record<string, string> {
  const p: Record<string, string> = {};
  HEADER_FIELDS.forEach(f => (p[f.key] = header[f.key] ?? ''));
  for (const d of DOC_TYPES) {
    const s = docs[d.key];
    p[`Doc${d.key}Definition`] = s?.definition ?? '';
    p[`Doc${d.key}Content`] = s?.content ?? '';
    if (d.hasFileName) p[`Doc${d.key}FileName`] = s?.fileName ?? '';
  }
  return p;
}

/** Same payload, but long base64 strings shortened so "Show JSON" stays readable. */
export function previewPayload(p: Record<string, string>): Record<string, string> {
  const o: Record<string, string> = {};
  for (const [k, v] of Object.entries(p)) {
    o[k] = k.endsWith('Content') && v.length > 60 ? `${v.slice(0, 40)}… (${v.length} chars)` : v;
  }
  return o;
}

/** "data:image/png;base64,AAAA" -> "AAAA" */
export function stripDataUrl(dataUrl: string): string {
  const i = dataUrl.indexOf(',');
  return i >= 0 ? dataUrl.slice(i + 1) : dataUrl;
}
