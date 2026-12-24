import { TestBed } from '@angular/core/testing';
import { Physicalinvoice } from './physicalinvoice';

describe('Physicalinvoice', () => {
  let service: Physicalinvoice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Physicalinvoice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
