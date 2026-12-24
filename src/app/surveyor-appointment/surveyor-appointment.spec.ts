import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SurveyorAppointment } from './surveyor-appointment';

describe('SurveyorAppointment', () => {
  let component: SurveyorAppointment;
  let fixture: ComponentFixture<SurveyorAppointment>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SurveyorAppointment],
    }).compileComponents();

    fixture = TestBed.createComponent(SurveyorAppointment);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
