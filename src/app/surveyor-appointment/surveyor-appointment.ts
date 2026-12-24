import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { environment } from '../../environments/environment';

interface SurveyorAppointmentRequest {
  InsClaimNo: string;
  InsPolicyNo: string;
  VISoFClaimNo: string;
  EstimateNo: string;
  EstimateVersion: string;
  SurveyorName: string;
  MobileNo: string;
  EmailID: string;
  SurveyorAppointmentDate: string;
  SurveyorAppointmentTime: string;
  ModeofSurvey: string | null;
  ClaimProvision: number;
}

@Component({
  selector: 'app-surveyor-appointment',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './surveyor-appointment.html',
  styleUrls: ['./surveyor-appointment.css'],
})
export class SurveyorAppointmentComponent {

  constructor(private http: HttpClient) {}

  formData: SurveyorAppointmentRequest = {
    InsClaimNo: 'MOT01061020',
    InsPolicyNo: '3005/RF-10042636/00/021',
    VISoFClaimNo: '3005/RF-10042636/00/022',
    EstimateNo: 'ET22090007',
    EstimateVersion: '0',
    SurveyorName: 'JAU PALIT',
    MobileNo: '9938023565',
    EmailID: 'SAURAV.PALIT@EXT.ICICILOMBARD.COM',
    SurveyorAppointmentDate: '07/01/2025',
    SurveyorAppointmentTime: '12:37',
    ModeofSurvey: null,
    ClaimProvision: 0
  };

  showJson = false;
  loading = false;
  message = '';
  errorMessage = '';
  apiResponse: unknown = null;

  get jsonPayload(): string {
    return JSON.stringify(this.formData, null, 2);
  }

  toggleJson(): void {
    this.showJson = !this.showJson;
  }

  async copyJson(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.jsonPayload);
      this.message = 'JSON copied successfully.';
      this.errorMessage = '';
    } catch {
      this.errorMessage = 'Unable to copy JSON.';
    }
  }

  resetForm(): void {
    this.formData = {
      InsClaimNo: '',
      InsPolicyNo: '',
      VISoFClaimNo: '',
      EstimateNo: '',
      EstimateVersion: '0',
      SurveyorName: '',
      MobileNo: '',
      EmailID: '',
      SurveyorAppointmentDate: '',
      SurveyorAppointmentTime: '',
      ModeofSurvey: null,
      ClaimProvision: 0
    };

    this.message = '';
    this.errorMessage = '';
    this.apiResponse = null;
  }

  submitAppointment(): void {

    this.message = '';
    this.errorMessage = '';
    this.apiResponse = null;

    const apiUrl = environment.surveyorAppointmentApiUrl;

    if (!apiUrl) {
      this.errorMessage =
        'Surveyor Appointment API URL is not configured.';
      return;
    }

    this.loading = true;

    this.http.post(apiUrl, this.formData).subscribe({

      next: (response) => {
        this.loading = false;
        this.apiResponse = response;
        this.message = 'Surveyor appointment submitted successfully.';
      },

      error: (error: HttpErrorResponse) => {
        this.loading = false;
        this.errorMessage =
          `Submission failed. HTTP status: ${error.status}`;
        console.error('Surveyor Appointment API error:', error);
      }

    });
  }
}