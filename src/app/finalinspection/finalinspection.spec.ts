import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Finalinspection } from './finalinspection';

describe('Finalinspection', () => {
  let component: Finalinspection;
  let fixture: ComponentFixture<Finalinspection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Finalinspection],
    }).compileComponents();

    fixture = TestBed.createComponent(Finalinspection);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
