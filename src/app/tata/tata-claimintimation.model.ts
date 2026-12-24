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
        "hint": "HH:mm:ss (24h)"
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
        "key": "Pincode"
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

// Form values are always text boxes; they are converted back to numbers when the request is built.
export const SAMPLE: Record<string, string> = {
  "VISOFClaimNo": "CLM00007326",
  "InsPolicyNo": "18395412",
  "DealerCode": "K010801KBS1",
  "DealerCity": "DELHI",
  "DealerState": "DELHI",
  "IntimationDate": "02/27/2026",
  "IntimationTime": "15:16:58",
  "AccidentDate": "02/26/2026",
  "AccidentTime": "03:02",
  "AccidentPlace": "Delhi",
  "AccidentCity": "167",
  "AccidentState": "9",
  "EngineNo": "45RGT5655665",
  "ChassisNo": "54TYR655756U56776",
  "RegistrationNo": "DL08DGF5465",
  "LossNature": "Partial Loss",
  "IsThirdPartyLoss": "0",
  "Remarks": "Test",
  "InsuredName": "MS. RAKSHANDA MANSURI",
  "MobileNumber": "9877765765",
  "ClaimIntimatedBy": " ",
  "IntimatorName": "Vivek Kumar",
  "ContactNumber": "8010455453",
  "Status64VB": "1",
  "EstimatedAmount": "0",
  "LabourRepairAmount": "0",
  "MetalAmount": "0",
  "RuberPlasticAmount": "0",
  "FibreAmount": "0",
  "GlassAmount": "0",
  "SalvageAmount": "0",
  "EstimateDate": "02/06/2026",
  "CustomerEmailID": "RAKSHANDAM.OS@TMIBASL.COM",
  "DriverType": "Self",
  "DriverName": "Driver Name",
  "DriverRelation": "",
  "DriverLicenseNumber": "TN89734823472411",
  "DriverLicenseExpiryDate": "02/28/2026",
  "Pincode": "110092"
};

/** Builds the request body in the same order as the API sample; numeric keys are sent as JSON numbers. */
export function buildPayload(values: Record<string, string>): Record<string, string | number> {
  const p: Record<string, string | number> = {};
  for (const k of KEYS) {
    const v = values[k] ?? '';
    p[k] = NUMERIC_KEYS.includes(k) ? Number(v) : v;
  }
  return p;
}
