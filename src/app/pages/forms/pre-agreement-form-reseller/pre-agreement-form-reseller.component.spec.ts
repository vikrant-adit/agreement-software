import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PreAgreementFormResellerComponent } from './pre-agreement-form-reseller.component';

describe('PreAgreementFormResellerComponent', () => {
  let component: PreAgreementFormResellerComponent;
  let fixture: ComponentFixture<PreAgreementFormResellerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PreAgreementFormResellerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PreAgreementFormResellerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
