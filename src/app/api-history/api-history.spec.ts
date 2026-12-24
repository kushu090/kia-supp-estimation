import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ApiHistory } from './api-history';

describe('ApiHistory', () => {
  let component: ApiHistory;
  let fixture: ComponentFixture<ApiHistory>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ApiHistory],
    }).compileComponents();

    fixture = TestBed.createComponent(ApiHistory);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
