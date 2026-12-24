export interface NavItem { path: string; label: string; icon: string; desc: string; }
export interface NavGroup {
  id: string; label: string; icon: string;
  basePath: string;            // URL prefix, e.g. '/kia'
  color: string;               // accent colour used on the dashboard
  tagline: string;
  items: NavItem[];
  defaultOpen?: boolean;
}

export const NAV_GROUPS: NavGroup[] = [
  {
    id: 'kia', label: 'KIA', icon: '🚗', basePath: '/kia', color: '#e11d48', defaultOpen: true,
    tagline: 'Claims, estimates, payments & documents',
    items: [
      { path: 'claim-intimation',       label: 'Claim Intimation',       icon: '📝', desc: 'Submit a new claim intimation.' },
      { path: 'supplementary-estimate', label: 'Supplementary Estimate', icon: '📄', desc: 'Submit a supplementary estimation request.' },
      { path: 'payment-request',        label: 'Payment Request',        icon: '💳', desc: 'Submit a payment request.' },
      { path: 'physical-invoice',       label: 'Physical Invoice',       icon: '🧾', desc: 'Submit physical invoice details.' },
      { path: 'final-inspection',       label: 'Final Inspection',       icon: '🔍', desc: 'Submit a final inspection request.' },
      { path: 'document-upload',        label: 'Document Upload',        icon: '📎', desc: 'Upload claim documents.' },
      { path: 'surveyor-appointment', label: 'Surveyor Appointment', icon: '📅', desc: 'Submit a surveyor appointment request.' },
      { path: 'api-history', label: 'API History', icon: '📜', desc: 'View the history of API calls made by the application.' }
    ],
  },














  
  {
    id: 'toyota', label: 'TOYOTA', icon: '🚙', basePath: '/toyota', color: '#f97316',
    tagline: 'Toyota claim intimation',
    items: [
      { path: 'claim-intimation', label: 'Claim Intimation', icon: '📝', desc: 'Submit a Toyota claim intimation.' },
    ],
  },
  {
    id: 'lexus', label: 'LEXUS', icon: '🏎️', basePath: '/lexus', color: '#94a3b8',
    tagline: 'Lexus claim intimation',
    items: [
      { path: 'claim-intimation', label: 'Claim Intimation', icon: '📝', desc: 'Submit a Lexus claim intimation.' },
    ],
  },
  {
    id: 'tata', label: 'TATA', icon: '🚛', basePath: '/tata', color: '#3b82f6',
    tagline: 'Tata claim intimation',
    items: [
      { path: 'claim-intimation', label: 'Claim Intimation', icon: '📝', desc: 'Submit a Tata claim intimation.' },
    ],
  },
  {
    id: 're', label: 'Royal Enfield', icon: '🏍️', basePath: '/re', color: '#22c55e',
    tagline: 'Claim intimation & document upload',
    items: [
      { path: 'claim-intimation', label: 'Claim Intimation', icon: '📝', desc: 'Submit an RE claim intimation.' },
      { path: 'document-upload',  label: 'Document Upload',  icon: '📎', desc: 'Upload RE claim documents.' },
    ],
  },
  {
  id: 'mahindra', label: 'MAHINDRA', icon: '🚜', basePath: '/mahindra', color: '#dc2626',
  tagline: 'Mahindra claim intimation',
  items: [
    { path: 'claim-intimation', label: 'Claim Intimation', icon: '📝', desc: 'Submit a Mahindra claim intimation.' },
  ],
},
  // Next OEM: copy a block above (id, label, icon, basePath, color, tagline, items).
];
