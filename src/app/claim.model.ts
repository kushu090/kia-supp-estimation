export interface LabourDetail {
  LabourClassificationType: string; LabourCode: string; LabourDescription: string;
  LabourFlatAmount: string; LabourFlatRate: string; LabourGSTPer: string;
  LabourQuantity: string; LabourSAC: string; LabourTaxAmount: string;
  LabourTotalAmount: string; LbrInsuAmtWithoutTax: string; LbrInsuDeprPercent: string;
}

export interface PartsDetail {
  Estp_Part_List_Price: string; PartAmount: string; PartClassificationType: string;
  PartDepriciation: string; PartDepriciationPrice: string; PartDescription: string;
  PartGSTPer: string; PartHSN: string; PartInsuDeprPercent: string;
  PartInsuListPrice: string; PartNo: string; PartQty: string; PartTax: string;
}

export interface SuppEstimationRequest {
  VISoFClaimNo: string; InsPolicyNo: string; DealerCode: string; IrdaTokenNo: string;
  EngineNo: string; ChassisNo: string; LossNature: string; EstimatedAmount: string;
  CauseOfAccident: string; Status64VB: string; LabourRepairAmount: string;
  SalvageAmount: string; EstimateDate: string; ImpactType: string; EstimateNo: string;
  EstimateVersion: string; PartAmount: string; TotalPartAmount: string;
  TotalLabourAmount: string; TotalLbrPartAmount: string; TowingChargesAmt: string;
  WorkshopExecutiveMobile: string; WorkshopExecutiveEmail: string;
  LabourDetails: LabourDetail[];
  PartsDetails: PartsDetail[];
}

export const HEADER_KEYS = [
  'VISoFClaimNo','InsPolicyNo','DealerCode','IrdaTokenNo','EngineNo','ChassisNo','LossNature',
  'EstimatedAmount','CauseOfAccident','Status64VB','LabourRepairAmount','SalvageAmount',
  'EstimateDate','ImpactType','EstimateNo','EstimateVersion','PartAmount','TotalPartAmount',
  'TotalLabourAmount','TotalLbrPartAmount','TowingChargesAmt','WorkshopExecutiveMobile',
  'WorkshopExecutiveEmail',
] as const;

export const LABOUR_KEYS = [
  'LabourClassificationType','LabourCode','LabourDescription','LabourFlatAmount','LabourFlatRate',
  'LabourGSTPer','LabourQuantity','LabourSAC','LabourTaxAmount','LabourTotalAmount',
  'LbrInsuAmtWithoutTax','LbrInsuDeprPercent',
] as const;

export const PART_KEYS = [
  'Estp_Part_List_Price','PartAmount','PartClassificationType','PartDepriciation',
  'PartDepriciationPrice','PartDescription','PartGSTPer','PartHSN','PartInsuDeprPercent',
  'PartInsuListPrice','PartNo','PartQty','PartTax',
] as const;

export const SAMPLE: SuppEstimationRequest = {
  VISoFClaimNo: 'ILGCL3001/KA-615/119', InsPolicyNo: '92531997', DealerCode: 'DL301',
  IrdaTokenNo: '1-7XXDG5R', EngineNo: 'D4FAKM930388', ChassisNo: 'MZBEN812LKN003593',
  LossNature: 'Partial Loss', EstimatedAmount: '59995.84', CauseOfAccident: 'delhi',
  Status64VB: '1', LabourRepairAmount: '41757.84', SalvageAmount: '0',
  EstimateDate: '10/28/2026', ImpactType: 'RIGHT', EstimateNo: 'T7189626', EstimateVersion: '1',
  PartAmount: '18238.00', TotalPartAmount: '18238.00', TotalLabourAmount: '41757.84',
  TotalLbrPartAmount: '59995.84', TowingChargesAmt: '0', WorkshopExecutiveMobile: '8800640348',
  WorkshopExecutiveEmail: 'arun.k@binarysemantics.com',
  LabourDetails: [
    { LabourClassificationType: 'Replacement', LabourCode: 'k9o11230',
      LabourDescription: 'FRONT DOOR PANEL ASSY (ONE SIDE) R&R', LabourFlatAmount: '1328',
      LabourFlatRate: '1.6', LabourGSTPer: '18%', LabourQuantity: '1', LabourSAC: '99872Parent9',
      LabourTaxAmount: '239.04', LabourTotalAmount: '1567.04', LbrInsuAmtWithoutTax: '1328.00',
      LbrInsuDeprPercent: '100%' },
    { LabourClassificationType: 'Painting', LabourCode: 'R0Kkoa1555',
      LabourDescription: 'Rear qtr Panel Painting - RH (Pearl)', LabourFlatAmount: '7794',
      LabourFlatRate: '1', LabourGSTPer: '18%', LabourQuantity: '1', LabourSAC: '998729',
      LabourTaxAmount: '1402.92', LabourTotalAmount: '9196.92', LbrInsuAmtWithoutTax: '7794.00',
      LbrInsuDeprPercent: '100%' },
  ],
  PartsDetails: [
    { Estp_Part_List_Price: '11088.98', PartAmount: '13085.00', PartClassificationType: 'Metal Items',
      PartDepriciation: '0%', PartDepriciationPrice: '11088.98', PartDescription: 'PANEL ASSY-FRONT DOOR,RH',
      PartGSTPer: '18%', PartHSN: '87082900', PartInsuDeprPercent: '100.00%',
      PartInsuListPrice: '11088.98', PartNo: '2115', PartQty: '1', PartTax: '1996.02' },
    { Estp_Part_List_Price: '502.54', PartAmount: '593.00', PartClassificationType: 'Plastic/Rubber/Nylon items',
      PartDepriciation: '0%', PartDepriciationPrice: '502.54', PartDescription: 'BLACK TAPE-FR DR FRAME UPR,RH',
      PartGSTPer: '18%', PartHSN: '39269099', PartInsuDeprPercent: '100.00%',
      PartInsuListPrice: '502.54', PartNo: '351PLOio', PartQty: '1', PartTax: '90.46' },
  ],
};
