export interface DocType {
  key: string;      // builds Doc<key>Definition / Doc<key>Content / Doc<key>FileName
  label: string;
  defaultDefinition: string;
}

// Order matches your request JSON
export const DOC_TYPES: DocType[] = [
  { key: 'WorkApproval',        label: 'Work Approval',         defaultDefinition: 'WorkApprovalDoc' },
  { key: 'SurveyAssess1',       label: 'Survey Assessment 1',   defaultDefinition: 'SurveyAssess1Doc' },
  { key: 'SurveyAssess2',       label: 'Survey Assessment 2',   defaultDefinition: 'SurveyAssess2Doc' },
  { key: 'SurveyAssess3',       label: 'Survey Assessment 3',   defaultDefinition: 'SurveyAssess3Doc' },
  { key: 'SurveyAssess4',       label: 'Survey Assessment 4',   defaultDefinition: 'SurveyAssess4Doc' },
  { key: 'SurveyAssess5',       label: 'Survey Assessment 5',   defaultDefinition: 'SurveyAssess5Doc' },
  { key: 'SurveyAssess6',       label: 'Survey Assessment 6',   defaultDefinition: 'SurveyAssess6Doc' },
  { key: 'SpotSurveyorReport',  label: 'Spot Surveyor Report',  defaultDefinition: 'SpotSurveyorReportDoc' },
  { key: 'DeliveryOrder',       label: 'Delivery Order',        defaultDefinition: 'DeliveryOrderDoc' }, // from your sample
];

export const HEADER_FIELDS = [
  { key: 'InsClaimNo', label: 'Insurance Claim No' },
] as const;

export interface DocState {
  definition: string;
  fileName: string;
  content: string;   // base64 only (no "data:...;base64," prefix)
  sizeKb: number;
}

export const SAMPLE_HEADER = { InsClaimNo: '1-6R1R465' };

export type Payload = Record<string, string | null>;

/**
 * Builds the request body. Documents that are not attached are sent as null
 * (not '') - this matches your sample JSON.
 */
export function buildPayload(
  header: Record<string, string>,
  docs: Record<string, DocState | undefined>,
): Payload {
  const p: Payload = {};
  HEADER_FIELDS.forEach(f => (p[f.key] = header[f.key] ?? ''));
  for (const d of DOC_TYPES) {
    const s = docs[d.key];
    p[`Doc${d.key}Definition`] = s ? s.definition : null;
    p[`Doc${d.key}Content`] = s ? s.content : null;
    p[`Doc${d.key}FileName`] = s ? s.fileName : null;
  }
  return p;
}

/** Same payload with long base64 shortened so "Show JSON" stays readable. */
export function previewPayload(p: Payload): Payload {
  const o: Payload = {};
  for (const [k, v] of Object.entries(p)) {
    o[k] = v && k.endsWith('Content') && v.length > 60 ? `${v.slice(0, 40)}… (${v.length} chars)` : v;
  }
  return o;
}

/** "data:image/png;base64,AAAA" -> "AAAA" */
export function stripDataUrl(dataUrl: string): string {
  const i = dataUrl.indexOf(',');
  return i >= 0 ? dataUrl.slice(i + 1) : dataUrl;
}
