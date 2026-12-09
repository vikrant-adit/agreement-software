import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  FormControl,
  FormsModule,
} from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { HeaderComponent } from '../../../header/header.component';
import {
  AgreementService,
  Agreement,
  User,
} from './services/agreement.service';
import {
  ConfirmationModalComponent,
  ConfirmationModalData,
} from './confirmation-modal/confirmation-modal.component';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';

@Component({
    selector: 'app-pre-agreement-form-reseller',
    imports: [
        MatButtonModule,
        HeaderComponent,
        MatInputModule,
        MatSelectModule,
        MatFormFieldModule,
        ReactiveFormsModule,
        FormsModule,
    ],
    templateUrl: './pre-agreement-form-reseller.component.html',
    styleUrl: './pre-agreement-form-reseller.component.scss'
})
export class PreAgreementFormResellerComponent {
  agreementForm: FormGroup;
  agreement: Agreement | null = null;
  currentUser: User | null = null;
  // agreement: any = null; // Replace with actual Agreement type
  // currentUser:any;
  // Modal state
  showConfirmModal = false;
  // confirmModalData: ConfirmationModalData = {
  //   title: 'Confirm Action',
  //   message: 'Are you sure?',
  //   confirmText: 'Yes',
  //   cancelText: 'No'
  // };
  confirmModalData: any = {
    title: 'Confirm Action',
    message: 'Are you sure?',
    confirmText: 'Yes',
    cancelText: 'No',
  };
  // Pricing variables
  monthlyOriginalTechBundlePrice = 599;
  monthlyOriginalAnalyticBundlePrice = 699;
  monthlyOriginalAdvancedAnalyticPrice = 349;
  annualOriginalTechBundlePrice = 549;
  annualOriginalAnalyticBundlePrice = 649;
  annualOriginalAdvancedAnalyticPrice = 299;
  monthlyDiscntTechBundlePrice = 449;
  monthlyDiscntAnalyticBundlePrice = 549;
  monthlyDiscntAdvancedAnalyticPrice = 249;
  annualDiscntTechBundlePrice = 399;
  annualDiscntAnalyticBundlePrice = 499;
  annualDiscntAdvancedAnalyticPrice = 199;
  hardwareCreditMonthly = 300;
  hardwareCreditAnnually = 750;

  // Form state variables
  userCreated = 0;
  salesPersonClient = '';
  hideClass = '';
  readonlyClass = '';
  resellerAgreementType = '';
  salesPersonPromotionType = '';
  currency = 'USD';
  techBundlePricingShow = '';

  // Agreement type options
  agreementTypeOptions = [

    {
      value: 'Show Only Advanced Analytics',
      label: 'Show Only Advanced Analytics',
    },
    {
      value: 'Show Only Advanced Analytics - Ideal Practices',
      label: 'Show Only Advanced Analytics - Ideal Practices',
    },
    {
      value: 'Show Only Advanced Analytics - Free 30-Day Trial',
      label: 'Show Only Advanced Analytics - Free 30-Day Trial',
    },
  ];

  // Client type options
  clientTypeOptions = [

    { value: 'New', label: 'New' },
    { value: 'Existing', label: 'Existing' },
  ];

  // Currency options
  currencyOptions = [
    { value: 'USD', label: 'USD' },
    { value: 'CAD', label: 'CAD' },
  ];

  // Industry options
  industryOptions = [

    { value: 'Dental', label: 'Dental' },
    { value: 'Optometry', label: 'Optometry' },
  ];

  // Multi-location options
  multiLocationOptions = [

    { value: 'Yes', label: 'Yes' },
    { value: 'No', label: 'No' },
  ];

  // Promotion type options
  promotionTypeOptions = [

    { value: 'Smile Source', label: 'Smile Source' },
    { value: 'TruBlu', label: 'TruBlu' },
    { value: 'DDSOM', label: 'DDSOM' },
    { value: 'AIDA Member', label: 'AIDA Member' },
    { value: 'Custom', label: 'Custom' },
    { value: 'Event', label: 'Event' },
    { value: 'Admin', label: 'Admin' },
  ];

  // PMS/EHR options
  pmsEhrOptions = [
    { value: 'CrystalPM', label: 'CrystalPM', class: 'opto-pms-ehr' },
    { value: 'OfficeMate', label: 'OfficeMate', class: 'opto-pms-ehr' },
    { value: 'RevolutionEHR', label: 'RevolutionEHR', class: 'opto-pms-ehr' },
    { value: 'AbelDent', label: 'AbelDent', class: 'dental-pms-ehr' },
    { value: 'ClearDent', label: 'ClearDent', class: 'dental-pms-ehr' },
    { value: 'Curve', label: 'Curve', class: 'dental-pms-ehr' },
    { value: 'Denticon', label: 'Denticon', class: 'dental-pms-ehr' },
    { value: 'Dentrix', label: 'Dentrix', class: 'dental-pms-ehr' },
    {
      value: 'Dentrix Ascend',
      label: 'Dentrix Ascend',
      class: 'dental-pms-ehr',
    },
    { value: 'Eaglesoft', label: 'Eaglesoft', class: 'dental-pms-ehr' },
    { value: 'Easy Dental', label: 'Easy Dental', class: 'dental-pms-ehr' },
    { value: 'OpenDental', label: 'OpenDental', class: 'dental-pms-ehr' },
    { value: 'PracticeWorks', label: 'PracticeWorks', class: 'dental-pms-ehr' },
    { value: 'Practice Web', label: 'Practice Web', class: 'dental-pms-ehr' },
    { value: 'Tracker', label: 'Tracker', class: 'dental-pms-ehr' },
  ];

  constructor(
    private fb: FormBuilder,
    // private agreementService: AgreementService,
    private router: Router
  ) {
    this.agreementForm = this.createForm();
  }

  ngOnInit(): void {
    this.loadCurrentUser();
    this.loadAgreement();
    this.initializeForm();
    this.setupFormSubscriptions();
  }

  private loadCurrentUser(): void {
    // this.agreementService.getCurrentUser().subscribe({
    //   next: (response) => {
    //     if (response.success && response.data) {
    //       this.currentUser = response.data;
    //     }
    //   },
    //   error: (error) => {
    //     console.error('Error loading current user:', error);
    //     // Fallback to default user for development
    //     this.currentUser = {
    //       id: '1',
    //       name: 'John Doe',
    //       email: 'john@example.com',
    //       designation: 'Reseller',
    //       user_group: 'Reseller',
    //       company_name: 'Example Company'
    //     };
    //   }
    // });
  }

  private loadAgreement(): void {
    // Check if we have an agreement ID in the route or service
    // this.agreement = this.agreementService.getCurrentAgreement();
  }

  private createForm(): FormGroup {
    return this.fb.group({
      user_type: [''],
      user_group: [''],
      user_id: [''],
      sales_person_account_name: [''],
      resellr_company_name: [''],
      resellr_name: [''],
      resellr_email: [''],
      resellr_poc_email: [''],
      hardware_credit_monthly: [this.hardwareCreditMonthly],
      hardware_credit_annually: [this.hardwareCreditAnnually],
      user_created: [0],
      reseller_agreement_type: ['', Validators.required],
      sales_person_client: [''],
      resellr_promotion_type: [''],
      currency_type: ['', Validators.required],
      resellr_practice_name: [''],
      resellr_contact_email: [''],
      resellr_practice_address1: [''],
      resellr_practice_address2: [''],
      resellr_city: [''],
      resellr_state: [''],
      resellr_office_phone: [''],
      resellr_office_website: [''],
      practice_industry: ['', Validators.required],
      reseller_multi_locations: ['', Validators.required],
      sales_person_promotion_type: [''],
      practice_ehr: [''],
      sales_person_account_id: [''],
      monthly_discnt_tech_bundle_price: [this.monthlyDiscntTechBundlePrice],
      monthly_discnt_analytic_bundle_price: [
        this.monthlyDiscntAnalyticBundlePrice,
      ],
      monthly_discnt_advanced_analytic_price: [
        this.monthlyDiscntAdvancedAnalyticPrice,
      ],
      annual_discnt_tech_bundle_price: [this.annualDiscntTechBundlePrice],
      annual_discnt_analytic_bundle_price: [
        this.annualDiscntAnalyticBundlePrice,
      ],
      annual_discnt_advanced_analytic_price: [
        this.annualDiscntAdvancedAnalyticPrice,
      ],
      activation_fee: [0],
    });
  }

  private initializeForm(): void {
    // Set initial values from current user
    this.agreementForm.patchValue({
      user_type: this.agreement?.user_type || this.currentUser?.designation,
      user_group: this.agreement?.user_group || this.currentUser?.user_group,
      user_id: this.currentUser?.id,
      sales_person_account_name:
        this.agreement?.sales_person_account_name || '',
      resellr_company_name:
        this.agreement?.resellr_company_name || this.currentUser?.company_name,
      resellr_name: this.agreement?.resellr_name || this.currentUser?.name,
      resellr_email: this.agreement?.resellr_email || this.currentUser?.email,
      hardware_credit_monthly:
        this.agreement?.hardware_credit_monthly || this.hardwareCreditMonthly,
      hardware_credit_annually:
        this.agreement?.hardware_credit_annually || this.hardwareCreditAnnually,
      user_created: this.agreement?.user_created || 0,
    });

    // Set form state based on agreement
    if (this.agreement) {
      this.currency = this.agreement.currency_type || 'USD';
      this.userCreated = this.agreement.user_created || 0;
      this.salesPersonClient = this.agreement.sales_person_client || '';
      this.resellerAgreementType = this.agreement.reseller_agreement_type || '';

      if (this.userCreated === 1) {
        this.hideClass = 'hidediv';
        this.readonlyClass = 'readonly_select';
        this.salesPersonClient = 'Existing';
        this.salesPersonPromotionType =
          this.agreement.sales_person_promotion_type || 'Custom';

        if (
          this.resellerAgreementType ===
          'Show Only Advanced Analytics - Free 30-Day Trial'
        ) {
          this.resellerAgreementType = 'Show Only Advanced Analytics';
        }
      }

      // Update pricing based on currency
      this.updatePricingForCurrency(this.currency);

      // Check PMS for analytics availability
      // this.checkPmsForAnalytics(this.agreement.practice_ehr);
    }

    // Set form values
    this.agreementForm.patchValue({
      reseller_agreement_type: this.resellerAgreementType,
      sales_person_client: this.salesPersonClient,
      currency_type: this.currency,
      sales_person_promotion_type: this.salesPersonPromotionType,
      resellr_practice_name: this.agreement?.resellr_practice_name || '',
      resellr_contact_email: this.agreement?.resellr_contact_email || '',
      resellr_practice_address1:
        this.agreement?.resellr_practice_address1 || '',
      resellr_practice_address2:
        this.agreement?.resellr_practice_address2 || '',
      resellr_city: this.agreement?.resellr_city || '',
      resellr_state: this.agreement?.resellr_state || '',
      resellr_office_phone: this.agreement?.resellr_office_phone || '',
      resellr_office_website: this.agreement?.resellr_office_website || '',
      practice_industry: this.agreement?.practice_industry || '',
      reseller_multi_locations: this.agreement?.multi_locations || '',
      practice_ehr: this.agreement?.practice_ehr || '',
      sales_person_account_id: this.agreement?.sales_person_account_id || '',
      monthly_discnt_tech_bundle_price:
        this.agreement?.monthly_discnt_tech_bundle_price ||
        this.monthlyDiscntTechBundlePrice,
      monthly_discnt_analytic_bundle_price:
        this.agreement?.monthly_discnt_analytic_bundle_price ||
        this.monthlyDiscntAnalyticBundlePrice,
      monthly_discnt_advanced_analytic_price:
        this.agreement?.monthly_discnt_advanced_analytic_price ||
        this.monthlyDiscntAdvancedAnalyticPrice,
      annual_discnt_tech_bundle_price:
        this.agreement?.annual_discnt_tech_bundle_price ||
        this.annualDiscntTechBundlePrice,
      annual_discnt_analytic_bundle_price:
        this.agreement?.annual_discnt_analytic_bundle_price ||
        this.annualDiscntAnalyticBundlePrice,
      annual_discnt_advanced_analytic_price:
        this.agreement?.annual_discnt_advanced_analytic_price ||
        this.annualDiscntAdvancedAnalyticPrice,
      activation_fee: this.agreement?.activation_fee || 0,
    });
  }

  private setupFormSubscriptions(): void {
    // Watch for currency changes
    this.agreementForm
      .get('currency_type')
      ?.valueChanges.subscribe((currency) => {
        if (currency) {
          this.updatePricingForCurrency(currency);
        }
      });

    // Watch for agreement type changes
    this.agreementForm
      .get('reseller_agreement_type')
      ?.valueChanges.subscribe((agreementType) => {
        this.resellerAgreementType = agreementType;
      });

    // Watch for PMS changes
    this.agreementForm.get('practice_ehr')?.valueChanges.subscribe((pms) => {
      this.checkPmsForAnalytics(pms);
    });
  }

  private updatePricingForCurrency(currency: string): void {
    if (currency === 'CAD') {
      this.monthlyOriginalTechBundlePrice = 879;
      this.monthlyOriginalAnalyticBundlePrice = 999;
      this.monthlyOriginalAdvancedAnalyticPrice = 499;
      this.annualOriginalTechBundlePrice = 799;
      this.annualOriginalAnalyticBundlePrice = 929;
      this.annualOriginalAdvancedAnalyticPrice = 429;
      this.monthlyDiscntTechBundlePrice = 649;
      this.monthlyDiscntAnalyticBundlePrice = 799;
      this.monthlyDiscntAdvancedAnalyticPrice = 379;
      this.annualDiscntTechBundlePrice = 579;
      this.annualDiscntAnalyticBundlePrice = 729;
      this.annualDiscntAdvancedAnalyticPrice = 299;
      this.hardwareCreditMonthly = 400;
      this.hardwareCreditAnnually = 1000;
    } else {
      this.monthlyOriginalTechBundlePrice = 599;
      this.monthlyOriginalAnalyticBundlePrice = 699;
      this.monthlyOriginalAdvancedAnalyticPrice = 349;
      this.annualOriginalTechBundlePrice = 549;
      this.annualOriginalAnalyticBundlePrice = 649;
      this.annualOriginalAdvancedAnalyticPrice = 299;
      this.monthlyDiscntTechBundlePrice = 449;
      this.monthlyDiscntAnalyticBundlePrice = 549;
      this.monthlyDiscntAdvancedAnalyticPrice = 249;
      this.annualDiscntTechBundlePrice = 399;
      this.annualDiscntAnalyticBundlePrice = 499;
      this.annualDiscntAdvancedAnalyticPrice = 199;
      this.hardwareCreditMonthly = 300;
      this.hardwareCreditAnnually = 750;
    }
  }

  private checkPmsForAnalytics(pms: string): void {
    const noAnalyticsPms = [
      'SoftDent',
      'PracticeWorks',
      'Easy Dental',
      'Denticon',
      'Practice Web',
    ];
    if (noAnalyticsPms.includes(pms)) {
      this.techBundlePricingShow = 'style=display:none;';
    } else {
      this.techBundlePricingShow = '';
    }
  }

  // Check if user has specific role
  hasRole(role: string): boolean {
    // This would integrate with your auth service
    return this.currentUser?.user_group === role;
  }

  // Check if user email domain is allowed
  isAllowedDomain(): boolean {
    const allowedDomains = ['idealpractices.com', 'adit.com'];
    const domain = this.currentUser?.email.split('@')[1];
    return domain ? allowedDomains.includes(domain) : false;
  }

  // Check if user is in specific group
  isInUserGroup(groups: string[]): boolean {
    return groups.includes(this.currentUser?.user_group ?? '');
  }

  // Check if user ID is in specific list
  isInUserIdList(ids: number[]): boolean {
    return ids.includes(parseInt(this.currentUser?.id ?? ''));
  }

  // Form submission
  onSubmit(): void {
    if (this.agreementForm.valid) {
      const formData = this.agreementForm.value;
      // const agreementData = this.agreementService.formatAgreementData(formData);

      if (this.agreement?.agreement_id) {
        // Update existing agreement
        // this.agreementService.updateAgreement(this.agreement.agreement_id, agreementData).subscribe({
        //   next: (response) => {
        //     if (response.success) {
        //       console.log('Agreement updated successfully');
        //       // Handle success (show message, redirect, etc.)
        //     }
        //   },
        //   error: (error) => {
        //     console.error('Error updating agreement:', error);
        //     // Handle error
        //   }
        // });
      } else {
        // Submit new agreement for approval
        // this.agreementService.submitForApproval(agreementData).subscribe({
        //   next: (response) => {
        //     if (response.success) {
        //       console.log('Agreement submitted for approval');
        //       // Handle success
        //     }
        //   },
        //   error: (error) => {
        //     console.error('Error submitting agreement:', error);
        //     // Handle error
        //   }
        // });
      }
    } else {
      this.markFormGroupTouched();
    }
  }

  // Approve agreement
  approveAgreement(): void {
    if (this.agreement?.agreement_id) {
      // this.agreementService.approveAgreement(this.agreement.agreement_id).subscribe({
      //   next: (response) => {
      //     if (response.success) {
      //       console.log('Agreement approved successfully');
      //       // Handle success
      //     }
      //   },
      //   error: (error) => {
      //     console.error('Error approving agreement:', error);
      //     // Handle error
      //   }
      // });
    }
  }

  // Decline agreement
  declineAgreement(): void {
    this.confirmModalData = {
      title: 'Confirm Decline?',
      message: 'Are you sure you want to decline this agreement?',
      showTextarea: true,
      textareaPlaceholder: 'Note for reseller',
      confirmText: 'Yes',
      cancelText: 'No',
      confirmButtonClass: 'button',
      cancelButtonClass: 'button',
    };
    this.showConfirmModal = true;
  }

  // Update presentation
  updatePresentation(): void {
    this.onSubmit(); // Same logic as form submission
  }

  // Handle modal confirmation
  onModalConfirmed(note: string): void {
    if (this.agreement?.agreement_id) {
      // this.agreementService.declineAgreement(this.agreement.agreement_id, note).subscribe({
      //   next: (response) => {
      //     if (response.success) {
      //       console.log('Agreement declined successfully');
      //       // Handle success
      //     }
      //   },
      //   error: (error) => {
      //     console.error('Error declining agreement:', error);
      //     // Handle error
      //   }
      // });
    }
    this.showConfirmModal = false;
  }

  // Handle modal cancellation
  onModalCancelled(): void {
    this.showConfirmModal = false;
  }

  // Handle modal close
  onModalClosed(): void {
    this.showConfirmModal = false;
  }

  private markFormGroupTouched(): void {
    Object.keys(this.agreementForm.controls).forEach((key) => {
      const control = this.agreementForm.get(key);
      control?.markAsTouched();
    });
  }

  // Get error message for a field
  getFieldError(fieldName: string): string {
    const control = this.agreementForm.get(fieldName);
    if (control?.errors && control.touched) {
      if (control.errors['required']) {
        return `${fieldName} is required`;
      }
      // Add more error types as needed
    }
    return '';
  }

  // Check if field has error
  hasFieldError(fieldName: string): boolean {
    const control = this.agreementForm.get(fieldName);
    return !!(control?.errors && control.touched);
  }
}
