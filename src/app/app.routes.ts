import { Routes } from '@angular/router';
import { authGuard, loginGuard } from './auth/auth.guard';
import { LoginComponent } from './login/login.component';
import { LayoutComponent } from './layout/layout.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { KiaFormComponent } from './kia-form.component';
import { Advancepayment } from './advancepayment/advancepayment';
import { Physicalinvoice } from './physicalinvoice/physicalinvoice';
import { Claimintimation } from './claimintimation/claimintimation';
import { Finalinspection } from './finalinspection/finalinspection';
import { Documentupload } from './documentupload/documentupload';
import { ToyotaClaimintimation } from './toyota/toyota-claimintimation';
import { LexusClaimintimation } from './lexus/lexus-claimintimation';
import { TataClaimintimation } from './tata/tata-claimintimation';
import { ReClaimintimation } from './re/re-claimintimation';
import { ReDocumentupload } from './document-upload/re-documentupload';
import {MahindraClaimintimation} from './mahindra/mahindra-claimintimation';
import { SurveyorAppointmentComponent } from './surveyor-appointment/surveyor-appointment';
import { ApiHistoryComponent } from './api-history/api-history.component';
export const routes: Routes = [
  { path: 'login', component: LoginComponent, canActivate: [loginGuard] },
  {
    path: '',
    component: LayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      { path: 'dashboard', component: DashboardComponent },

      { path: 'kia', children: [
        { path: 'claim-intimation',       component: Claimintimation },
        { path: 'supplementary-estimate', component: KiaFormComponent },
        { path: 'payment-request',        component: Advancepayment },
        { path: 'physical-invoice',       component: Physicalinvoice },
        { path: 'final-inspection',       component: Finalinspection },
        { path: 'document-upload',        component: Documentupload },
        { path: 'surveyor-appointment', component: SurveyorAppointmentComponent},
        { path: 'api-history',component: ApiHistoryComponent}
      ]},
      { path: 'toyota', children: [
        { path: 'claim-intimation', component: ToyotaClaimintimation },
      ]},

{
  path: 'lexus',
  children: [
    { path: 'claim-intimation', component: LexusClaimintimation },
  ],

},
{
  path: 'tata',
  children: [
    { path: 'claim-intimation', component: TataClaimintimation },
  ],
},
{
  path: 're',
  children: [
    { path: 'claim-intimation', component: ReClaimintimation },
     { path: 'document-upload',  component: ReDocumentupload },
  ],
},
{
  path: 'mahindra',
  children: [
    { path: 'claim-intimation', component: MahindraClaimintimation },
  ],
},

      // old KIA URL redirects (if you kept them) go here
    ],
  },
  { path: '**', redirectTo: '' },   // must stay LAST
];