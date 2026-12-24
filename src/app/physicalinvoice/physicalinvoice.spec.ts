import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Physicalinvoice } from './physicalinvoice';

describe('Physicalinvoice', () => {
  let component: Physicalinvoice;
  let fixture: ComponentFixture<Physicalinvoice>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Physicalinvoice],
    }).compileComponents();

    fixture = TestBed.createComponent(Physicalinvoice);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
