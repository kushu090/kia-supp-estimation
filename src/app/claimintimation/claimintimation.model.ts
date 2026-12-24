export interface ClaimIntimationRequest {
  [key: string]: any;
  LabourDetails: Record<string, string>[];
  PartsDetails: Record<string, string>[];
}

export interface FieldDef { key: string; hint?: string; }
export interface SectionDef { title: string; fields: FieldDef[]; }

export const SECTIONS: SectionDef[] = [
  {
    "title": "Policy & Claim",
    "fields": [
      {
        "key": "InsPolicyNo"
      },
      {
        "key": "VISoFClaimNo"
      },
      {
        "key": "AddonSpecificCover"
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
      },
      {
        "key": "DealerWorkshopCode"
      }
    ]
  },
  {
    "title": "Intimation & Accident",
    "fields": [
      {
        "key": "IntimationDate",
        "hint": "MM/DD/YYYY"
      },
      {
        "key": "IntimationTime",
        "hint": "HH:mm (24h)"
      },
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
        "key": "AccidentCity"
      },
      {
        "key": "AccidentState"
      },
      {
        "key": "AccidentPINcode"
      },
      {
        "key": "CauseOfAccident"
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
        "key": "IsThirdPartyLoss"
      },
      {
        "key": "ImpactType"
      }
    ]
  },
  {
    "title": "Insured & Intimator",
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
        "key": "CustomerEmailID"
      },
      {
        "key": "ClaimIntimatedBy"
      },
      {
        "key": "IntimatorName"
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
      },
      {
        "key": "DriverLicenseIssuanceAuthorityCode"
      }
    ]
  },
  {
    "title": "Estimate",
    "fields": [
      {
        "key": "EstimateDate",
        "hint": "DD-MON-YYYY e.g. 19-OCT-2026"
      },
      {
        "key": "EstimateNo"
      },
      {
        "key": "EstimateVersion"
      },
      {
        "key": "EstimatedAmount"
      },
      {
        "key": "LabourRepairAmount"
      },
      {
        "key": "PartAmount"
      },
      {
        "key": "TotalLabourAmount"
      },
      {
        "key": "TotalPartAmount"
      },
      {
        "key": "TotalLbrPartAmount"
      },
      {
        "key": "SalvageAmount"
      },
      {
        "key": "Status64VB"
      }
    ]
  },
  {
    "title": "FIR, Inspection & Towing",
    "fields": [
      {
        "key": "IsFirDone"
      },
      {
        "key": "FIRDetail"
      },
      {
        "key": "PolicyStationName"
      },
      {
        "key": "PolicyStationCityName"
      },
      {
        "key": "IsVideoStrmInspReqd"
      },
      {
        "key": "TowingChargesPaidBy"
      },
      {
        "key": "TowingChargesAmt"
      }
    ]
  },
  {
    "title": "Workshop Executive",
    "fields": [
      {
        "key": "WorkshopExecutiveEmail"
      },
      {
        "key": "WorkshopExecutiveMobile"
      }
    ]
  }
];

export const HEADER_KEYS: string[] = SECTIONS.flatMap(s => s.fields.map(f => f.key));

// NOTE: GST keys are upper-case in this API (LABOURGSTPER / PARTGSTPER)
export const LABOUR_KEYS: string[] = [
  "LabourClassificationType",
  "LabourCode",
  "LabourDescription",
  "LabourFlatAmount",
  "LabourFlatRate",
  "LABOURGSTPER",
  "LabourQuantity",
  "LabourSAC",
  "LabourTaxAmount",
  "LabourTotalAmount",
  "LbrInsuAmtWithoutTax",
  "LbrInsuDeprPercent"
];

export const PART_KEYS: string[] = [
  "Estp_Part_List_Price",
  "PartAmount",
  "PartClassificationType",
  "PartDepriciation",
  "PartDepriciationPrice",
  "PartDescription",
  "PARTGSTPER",
  "PartHSN",
  "PartInsuDeprPercent",
  "PartInsuListPrice",
  "PartNo",
  "PartQty",
  "PartTax"
];

export const SAMPLE: ClaimIntimationRequest = {
  "InsPolicyNo": "92531997",
  "VISoFClaimNo": "ILGCL3001/KA-615/104",
  "AddonSpecificCover": "T",
  "DealerCode": "DL301",
  "DealerCity": "DELHI",
  "DealerState": "DELHI",
  "DealerWorkshopCode": "10583",
  "IntimationDate": "10/18/2026",
  "IntimationTime": "15:34",
  "AccidentDate": "12/31/2025",
  "AccidentTime": "10:20",
  "AccidentPlace": "delhi",
  "AccidentCity": "167",
  "AccidentState": "9",
  "AccidentPINcode": "110092",
  "CauseOfAccident": "delhi",
  "EngineNo": "D4FAKM930388",
  "ChassisNo": "MZBEN812LKN003593",
  "RegistrationNo": "DL01ba1234",
  "LossNature": "Partial Loss",
  "IsThirdPartyLoss": "0",
  "ImpactType": "RIGHT",
  "InsuredName": "Mr. Shubham Singh",
  "MobileNumber": "9311170473",
  "ContactNumber": "9311170473",
  "CustomerEmailID": "navin.kumar@binarysemantics.com",
  "ClaimIntimatedBy": "O",
  "IntimatorName": "Mr. Shubham Singh",
  "DriverType": "Self",
  "DriverName": "Mr. Shubham Singh",
  "DriverRelation": "",
  "DriverLicenseNumber": "DL0420110001234",
  "DriverLicenseExpiryDate": "09/20/2030",
  "DriverLicenseIssuanceAuthorityCode": "809",
  "EstimateDate": "19-OCT-2026",
  "EstimateNo": "T7189392",
  "EstimateVersion": "0",
  "EstimatedAmount": "59995.84",
  "LabourRepairAmount": "41757.84",
  "PartAmount": "18238.00",
  "TotalLabourAmount": "41757.84",
  "TotalPartAmount": "18238.00",
  "TotalLbrPartAmount": "59995.84",
  "SalvageAmount": "0",
  "Status64VB": "1",
  "IsFirDone": "0",
  "FIRDetail": "",
  "PolicyStationName": "",
  "PolicyStationCityName": "",
  "IsVideoStrmInspReqd": "0",
  "TowingChargesPaidBy": "",
  "TowingChargesAmt": "0",
  "WorkshopExecutiveEmail": "arun.k@binarysemantics.com",
  "WorkshopExecutiveMobile": "8800640348",
  "LabourDetails": [
    {
      "LabourClassificationType": "Replacement",
      "LabourCode": "71711230",
      "LabourDescription": "FRONT DOOR PANEL ASSY (ONE SIDE) R&R",
      "LabourFlatAmount": "1328",
      "LabourFlatRate": "1.6",
      "LABOURGSTPER": "18%",
      "LabourQuantity": "1",
      "LabourSAC": "99872Parent9",
      "LabourTaxAmount": "239.04",
      "LabourTotalAmount": "1567.04",
      "LbrInsuAmtWithoutTax": "1328.00",
      "LbrInsuDeprPercent": "100%"
    },
    {
      "LabourClassificationType": "Painting",
      "LabourCode": "R962555",
      "LabourDescription": "Rear qtr Panel Painting - RH (Pearl)",
      "LabourFlatAmount": "7794",
      "LabourFlatRate": "1",
      "LABOURGSTPER": "18%",
      "LabourQuantity": "1",
      "LabourSAC": "998729",
      "LabourTaxAmount": "1402.92",
      "LabourTotalAmount": "9196.92",
      "LbrInsuAmtWithoutTax": "7794.00",
      "LbrInsuDeprPercent": "100%"
    }
  ],
  "PartsDetails": [
    {
      "Estp_Part_List_Price": "11088.98",
      "PartAmount": "13085.00",
      "PartClassificationType": "Metal Items",
      "PartDepriciation": "0%",
      "PartDepriciationPrice": "11088.98",
      "PartDescription": "PANEL ASSY-FRONT DOOR,RH",
      "PARTGSTPER": "18%",
      "PartHSN": "87082900",
      "PartInsuDeprPercent": "100.00%",
      "PartInsuListPrice": "11088.98",
      "PartNo": "10045",
      "PartQty": "1",
      "PartTax": "1996.02"
    },
    {
      "Estp_Part_List_Price": "502.54",
      "PartAmount": "593.00",
      "PartClassificationType": "Plastic/Rubber/Nylon items",
      "PartDepriciation": "0%",
      "PartDepriciationPrice": "502.54",
      "PartDescription": "BLACK TAPE-FR DR FRAME UPR,RH",
      "PARTGSTPER": "18%",
      "PartHSN": "39269099",
      "PartInsuDeprPercent": "100.00%",
      "PartInsuListPrice": "502.54",
      "PartNo": "76lk80",
      "PartQty": "1",
      "PartTax": "90.46"
    }
  ]
};
