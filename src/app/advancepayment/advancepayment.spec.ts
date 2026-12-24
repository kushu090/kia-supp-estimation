import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Advancepayment } from './advancepayment';

describe('Advancepayment', () => {
  let component: Advancepayment;
  let fixture: ComponentFixture<Advancepayment>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Advancepayment],
    }).compileComponents();

    fixture = TestBed.createComponent(Advancepayment);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
