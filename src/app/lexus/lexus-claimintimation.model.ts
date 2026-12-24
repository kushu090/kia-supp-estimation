export interface FieldDef { key: string; hint?: string; }
export interface SectionDef { title: string; fields: FieldDef[]; }

export const SECTIONS: SectionDef[] = [
  {
    "title": "Policy & Claim",
    "fields": [
      {
        "key": "PolicyNo"
      },
      {
        "key": "ClaimNo"
      },
      {
        "key": "ClaimIntimationDate",
        "hint": "DD-MON-YYYY"
      },
      {
        "key": "IntimationDate",
        "hint": "DD-MON-YYYY"
      },
      {
        "key": "IntimationTime",
        "hint": "HH:mm (24h)"
      },
      {
        "key": "ClaimStatus"
      },
      {
        "key": "ClaimStatusRemarks"
      },
      {
        "key": "ClaimEstimationAmount",
        "hint": "e.g. 17000"
      }
    ]
  },
  {
    "title": "Insured & Vehicle",
    "fields": [
      {
        "key": "InsuredName"
      },
      {
        "key": "ContactNumber"
      },
      {
        "key": "VehicleNumber"
      },
      {
        "key": "EngineNo"
      },
      {
        "key": "ChassisNo"
      },
      {
        "key": "RelationWithInsured"
      }
    ]
  },
  {
    "title": "Driver",
    "fields": [
      {
        "key": "DriverName"
      },
      {
        "key": "LicenceNumber"
      }
    ]
  },
  {
    "title": "Accident",
    "fields": [
      {
        "key": "AccidentDate",
        "hint": "DD-MON-YYYY e.g. 20-Jan-2026"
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
        "key": "AccidentPlacePincode"
      },
      {
        "key": "AccidentRemarks"
      }
    ]
  },
  {
    "title": "Loss & Policy Flags",
    "fields": [
      {
        "key": "LossNature"
      },
      {
        "key": "LossNatureRemarks"
      },
      {
        "key": "Is64VbStatus",
        "hint": "YES / NO"
      },
      {
        "key": "BreakIn",
        "hint": "YES / NO"
      },
      {
        "key": "NCBStatus",
        "hint": "YES / NO"
      },
      {
        "key": "ThirdPartyLoss",
        "hint": "YES / NO"
      },
      {
        "key": "IsCashless",
        "hint": "YES / NO (optional)"
      }
    ]
  },
  {
    "title": "Workshop",
    "fields": [
      {
        "key": "Workshopcode"
      },
      {
        "key": "WorkshopName"
      },
      {
        "key": "WorkshopCity"
      },
      {
        "key": "WorkshopState"
      }
    ]
  },
  {
    "title": "Service Advisor",
    "fields": [
      {
        "key": "ServiceAdvisorName"
      },
      {
        "key": "ServiceAdvisorEmail",
        "hint": "name@domain.com"
      },
      {
        "key": "ServiceAdvisorMobileNo"
      }
    ]
  }
];

export const KEYS: string[] = SECTIONS.flatMap(s => s.fields.map(f => f.key));

export const SAMPLE: Record<string, string> = {
  "Is64VbStatus": "YES",
  "AccidentCity": "GURGAON",
  "AccidentDate": "20-Jan-2026",
  "AccidentPlace": "ANANTAPUR",
  "AccidentTime": "11:42",
  "AccidentRemarks": "AS PER CLAIM FORM",
  "Workshopcode": "DL03A",
  "BreakIn": "NO",
  "ClaimEstimationAmount": "17000",
  "ClaimIntimationDate": "06-Mar-2026",
  "ClaimStatus": "Intimated",
  "ClaimStatusRemarks": "IC Claim Number Pending IC",
  "DriverName": "Mr. SAGAR SHARMA",
  "EngineNo": "2123231",
  "ChassisNo": "23424324",
  "InsuredName": "CAPITAL VEHICLES SALES LIMITED",
  "IntimationTime": "10:31",
  "IsCashless": "",
  "LicenceNumber": "HR4720120208584",
  "IntimationDate": "05-Mar-2026",
  "LossNature": "Partial Loss",
  "LossNatureRemarks": "Accidental external means",
  "NCBStatus": "NO",
  "ContactNumber": "9622324631",
  "PolicyNo": "LIT/51001900",
  "VehicleNumber": "HR26CH9018",
  "RelationWithInsured": "Others",
  "ClaimNo": "CLM92498860/617851111",
  "ThirdPartyLoss": "NO",
  "WorkshopName": "MGF TOYOTA",
  "WorkshopCity": "HYDERABAD",
  "WorkshopState": "HARYANA",
  "AccidentPlacePincode": "18121106",
  "ServiceAdvisorName": "Tanmay",
  "ServiceAdvisorEmail": "p@gmail.com",
  "ServiceAdvisorMobileNo": "9621236542"
};
