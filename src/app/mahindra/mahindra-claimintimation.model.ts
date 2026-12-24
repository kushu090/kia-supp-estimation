export interface FieldDef { key: string; hint?: string; type?: 'number'; }
export interface SectionDef { title: string; fields: FieldDef[]; }

export const SECTIONS: SectionDef[] = [
  {
    "title": "Policy & Claim",
    "fields": [
      {
        "key": "VISOFClaimNo"
      },
      {
        "key": "InsPolicyNo"
      },
      {
        "key": "IntimationDate",
        "hint": "MM/DD/YYYY"
      },
      {
        "key": "IntimationTime",
        "hint": "HH:mm (24h)"
      },
      {
        "key": "ClaimIntimatedBy"
      },
      {
        "key": "IntimatorName"
      },
      {
        "key": "Remarks"
      }
    ]
  },
  {
    "title": "Dealer",
    "fields": [
      {
        "key": "DealerCode"
      },
      {
        "key": "DealerCity"
      },
      {
        "key": "DealerState"
      }
    ]
  },
  {
    "title": "Accident",
    "fields": [
      {
        "key": "AccidentDate",
        "hint": "MM/DD/YYYY"
      },
      {
        "key": "AccidentTime",
        "hint": "HH:mm (24h)"
      },
      {
        "key": "AccidentPlace"
      },
      {
        "key": "AccidentCity",
        "type": "number"
      },
      {
        "key": "AccidentState",
        "type": "number"
      },
      {
        "key": "Pincode",
        "type": "number"
      }
    ]
  },
  {
    "title": "Vehicle & Loss",
    "fields": [
      {
        "key": "EngineNo"
      },
      {
        "key": "ChassisNo"
      },
      {
        "key": "RegistrationNo"
      },
      {
        "key": "LossNature"
      },
      {
        "key": "IsThirdPartyLoss",
        "type": "number"
      },
      {
        "key": "Status64VB",
        "type": "number"
      }
    ]
  },
  {
    "title": "Insured",
    "fields": [
      {
        "key": "InsuredName"
      },
      {
        "key": "MobileNumber"
      },
      {
        "key": "ContactNumber"
      },
      {
        "key": "CustomerEmailID",
        "hint": "name@domain.com"
      }
    ]
  },
  {
    "title": "Driver",
    "fields": [
      {
        "key": "DriverType"
      },
      {
        "key": "DriverName"
      },
      {
        "key": "DriverRelation"
      },
      {
        "key": "DriverLicenseNumber"
      },
      {
        "key": "DriverLicenseExpiryDate",
        "hint": "MM/DD/YYYY"
      }
    ]
  },
  {
    "title": "Estimate",
    "fields": [
      {
        "key": "EstimateDate",
        "hint": "MM/DD/YYYY"
      },
      {
        "key": "EstimatedAmount",
        "type": "number"
      },
      {
        "key": "LabourRepairAmount",
        "type": "number"
      },
      {
        "key": "MetalAmount",
        "type": "number"
      },
      {
        "key": "RuberPlasticAmount",
        "type": "number"
      },
      {
        "key": "FibreAmount",
        "type": "number"
      },
      {
        "key": "GlassAmount",
        "type": "number"
      },
      {
        "key": "SalvageAmount",
        "type": "number"
      }
    ]
  }
];

export const KEYS: string[] = SECTIONS.flatMap(s => s.fields.map(f => f.key));
export const NUMERIC_KEYS: string[] = SECTIONS.flatMap(s => s.fields.filter(f => f.type === 'number').map(f => f.key));

// Form values are always text boxes; numeric keys are converted back to JSON numbers when the request is built.
// (DealerCity / DealerState are "0" STRINGS in the Mahindra API, so they stay text.)
export const SAMPLE: Record<string, string> = {
  "VISOFClaimNo": "ITG/CL5433/1918011321",
  "InsPolicyNo": "38000161",
  "DealerCode": "A011761A2Z1",
  "DealerCity": "0",
  "DealerState": "0",
  "IntimationDate": "10/08/2025",
  "IntimationTime": "14:02",
  "AccidentDate": "10/08/2025",
  "AccidentTime": "18:29",
  "AccidentPlace": "ABOHAR",
  "AccidentCity": "268",
  "AccidentState": "33",
  "EngineNo": "J3A5FBS1009596",
  "ChassisNo": "ME3J3D5FBS1007367",
  "RegistrationNo": "TN-18-BU-0088",
  "LossNature": "Partial Loss",
  "IsThirdPartyLoss": "0",
  "EstimatedAmount": "84000",
  "Remarks": "MENTION IN CLAIM FORM",
  "InsuredName": "MR. AMIT CHANAN",
  "MobileNumber": "9728883339",
  "ClaimIntimatedBy": "R",
  "IntimatorName": "BAJRANG",
  "ContactNumber": "9896539305",
  "Status64VB": "1",
  "LabourRepairAmount": "0",
  "MetalAmount": "0",
  "RuberPlasticAmount": "0",
  "FibreAmount": "0",
  "GlassAmount": "0",
  "SalvageAmount": "0",
  "EstimateDate": "10/08/2025",
  "CustomerEmailID": "VIKRAMBATH62@GMAIL.COM",
  "DriverType": "Other Driver",
  "DriverName": "VIKAS YADAV",
  "DriverRelation": "Friend",
  "DriverLicenseNumber": "HR2120120082940",
  "DriverLicenseExpiryDate": "08/20/2032",
  "Pincode": "125033"
};

export function buildPayload(values: Record<string, string>): Record<string, string | number> {
  const p: Record<string, string | number> = {};
  for (const k of KEYS) {
    const v = values[k] ?? '';
    p[k] = NUMERIC_KEYS.includes(k) ? Number(v) : v;
  }
  return p;
}
