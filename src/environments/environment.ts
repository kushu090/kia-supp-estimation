export const environment = {
  apiUrl: '/oem-claims-uat/Kia/SuppEstimationInbound',
  paymentApiUrl: '/oem-claims-uat/Kia/AdvancePayment',
  physicalInvoiceApiUrl: '/oem-claims-uat/Kia/PhysicalInvoice',
  claimIntimationApiUrl: '/oem-claims-uat/Kia/ClaimIntimation',
  finalInspectionApiUrl: '/oem-claims-uat/Kia/FinalInspection',
  toyotaClaimIntimationApiUrl: '/oem-claims-uat/ToyotaClaim/ClaimIntimation',
  lexusClaimIntimationApiUrl: '/oem-claims-uat/LexusClaim/ClaimIntimation',
  uploadDocumentsApiUrl: '/Kia/uploadDocuments',
  tataClaimIntimationApiUrl: '/tataclaims_uat/ClaimIntimation/Tata',
  reClaimIntimationApiUrl: '/oem-claims-uat/REClaim/ClaimIntimation',
  reUploadDocumentsApiUrl: '/oem-claims-uat/REClaim/uploadDocuments',
  mahindraClaimIntimationApiUrl: '/oem-claims-uat/MahindraClaim/ClaimIntimation',
  surveyorAppointmentApiUrl: '/visof-api/VISOFCLAIMSrv/Visof_ClaimService.svc/params?service=VisofAppointSurveyor',
  username: 'kiawsuat',
  password: 'aXRnaUAxMjM=',

  appUsers: [
  {
    username: 'kushagra',
    password: 'kush@123',
    displayName: 'Kushagra Srivastava',
    role: 'SUPER_ADMIN',
    allowedOems: ['KIA', 'TOYOTA', 'LEXUS', 'TATA', 'RE', 'MAHINDRA']
  },
  {
    username: 'admin',
    password: 'admin@123',
    displayName: 'Admin',
    role: 'ADMIN',
    allowedOems: ['KIA', 'TOYOTA', 'LEXUS', 'TATA', 'RE', 'MAHINDRA']
  },
  {
    username: 'shobhit',
    password: 'shobhit@123',
    displayName: 'Shobhit Srivastava',
    role: 'USER',
    allowedOems: ['KIA']
  },
  {
    username: 'mohit',
    password: 'mohit@123',
    displayName: 'Mohit Srivastava',
    role: 'USER',
    allowedOems: ['TOYOTA', 'LEXUS']
  }
],

};
