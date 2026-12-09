import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { map, catchError } from 'rxjs/operators';

export interface Agreement {
  agreement_id?: string;
  user_type?: string;
  user_group?: string;
  user_id?: string;
  sales_person_account_name?: string;
  resellr_company_name?: string;
  resellr_name?: string;
  resellr_email?: string;
  hardware_credit_monthly?: number;
  hardware_credit_annually?: number;
  user_created?: number;
  sales_person_client?: string;
  reseller_agreement_type?: string;
  sales_person_promotion_type?: string;
  currency_type?: string;
  resellr_practice_name?: string;
  resellr_contact_email?: string;
  resellr_practice_address1?: string;
  resellr_practice_address2?: string;
  resellr_city?: string;
  resellr_state?: string;
  resellr_office_phone?: string;
  resellr_office_website?: string;
  practice_industry?: string;
  multi_locations?: string;
  practice_ehr?: string;
  sales_person_account_id?: string;
  monthly_discnt_tech_bundle_price?: number;
  monthly_discnt_analytic_bundle_price?: number;
  monthly_discnt_advanced_analytic_price?: number;
  annual_discnt_tech_bundle_price?: number;
  annual_discnt_analytic_bundle_price?: number;
  annual_discnt_advanced_analytic_price?: number;
  activation_fee?: number;
  status?: string;
  created_at?: string;
  updated_at?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  designation: string;
  user_group: string;
  company_name: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: any;
}

@Injectable({
  providedIn: 'root'
})
export class AgreementService {
  private baseUrl = '/api'; // Adjust this to your API base URL
  private currentAgreementSubject = new BehaviorSubject<Agreement | null>(null);
  public currentAgreement$ = this.currentAgreementSubject.asObservable();

  constructor(private http: HttpClient) {}

  // Get current agreement
  getCurrentAgreement(): Agreement | null {
    return this.currentAgreementSubject.value;
  }

  // Set current agreement
  setCurrentAgreement(agreement: Agreement | null): void {
    this.currentAgreementSubject.next(agreement);
  }

  // Create new agreement
  createAgreement(agreementData: Partial<Agreement>): Observable<ApiResponse<Agreement>> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'X-CSRF-TOKEN': this.getCsrfToken()
    });

    return this.http.post<ApiResponse<Agreement>>(`${this.baseUrl}/agreements`, agreementData, { headers })
      .pipe(
        map(response => {
          if (response.success && response.data) {
            this.setCurrentAgreement(response.data);
          }
          return response;
        }),
        catchError(this.handleError)
      );
  }

  // Update existing agreement
  updateAgreement(agreementId: string, agreementData: Partial<Agreement>): Observable<ApiResponse<Agreement>> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'X-CSRF-TOKEN': this.getCsrfToken()
    });

    return this.http.put<ApiResponse<Agreement>>(`${this.baseUrl}/agreements/${agreementId}`, agreementData, { headers })
      .pipe(
        map(response => {
          if (response.success && response.data) {
            this.setCurrentAgreement(response.data);
          }
          return response;
        }),
        catchError(this.handleError)
      );
  }

  // Get agreement by ID
  getAgreement(agreementId: string): Observable<ApiResponse<Agreement>> {
    return this.http.get<ApiResponse<Agreement>>(`${this.baseUrl}/agreements/${agreementId}`)
      .pipe(
        map(response => {
          if (response.success && response.data) {
            this.setCurrentAgreement(response.data);
          }
          return response;
        }),
        catchError(this.handleError)
      );
  }

  // Approve agreement
  approveAgreement(agreementId: string): Observable<ApiResponse<Agreement>> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'X-CSRF-TOKEN': this.getCsrfToken()
    });

    return this.http.post<ApiResponse<Agreement>>(`${this.baseUrl}/agreements/${agreementId}/approve`, {}, { headers })
      .pipe(
        map(response => {
          if (response.success && response.data) {
            this.setCurrentAgreement(response.data);
          }
          return response;
        }),
        catchError(this.handleError)
      );
  }

  // Decline agreement
  declineAgreement(agreementId: string, note: string): Observable<ApiResponse<Agreement>> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'X-CSRF-TOKEN': this.getCsrfToken()
    });

    return this.http.post<ApiResponse<Agreement>>(`${this.baseUrl}/agreements/${agreementId}/decline`, 
      { note_for_reseller: note }, { headers })
      .pipe(
        map(response => {
          if (response.success && response.data) {
            this.setCurrentAgreement(response.data);
          }
          return response;
        }),
        catchError(this.handleError)
      );
  }

  // Validate account ID
  validateAccountId(accountId: string): Observable<ApiResponse<{ valid: boolean; account_name?: string }>> {
    return this.http.get<ApiResponse<{ valid: boolean; account_name?: string }>>(`${this.baseUrl}/validate-account/${accountId}`)
      .pipe(catchError(this.handleError));
  }

  // Get current user
  getCurrentUser(): Observable<ApiResponse<User>> {
    return this.http.get<ApiResponse<User>>(`${this.baseUrl}/user`)
      .pipe(catchError(this.handleError));
  }

  // Get pricing for currency
  getPricingForCurrency(currency: string): Observable<ApiResponse<any>> {
    return this.http.get<ApiResponse<any>>(`${this.baseUrl}/pricing/${currency}`)
      .pipe(catchError(this.handleError));
  }

  // Check PMS analytics availability
  checkPmsAnalytics(pms: string): Observable<ApiResponse<{ available: boolean }>> {
    return this.http.get<ApiResponse<{ available: boolean }>>(`${this.baseUrl}/pms-analytics/${pms}`)
      .pipe(catchError(this.handleError));
  }

  // Submit for approval
  submitForApproval(agreementData: Partial<Agreement>): Observable<ApiResponse<Agreement>> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'X-CSRF-TOKEN': this.getCsrfToken()
    });

    return this.http.post<ApiResponse<Agreement>>(`${this.baseUrl}/agreements/submit`, agreementData, { headers })
      .pipe(
        map(response => {
          if (response.success && response.data) {
            this.setCurrentAgreement(response.data);
          }
          return response;
        }),
        catchError(this.handleError)
      );
  }

  // Get CSRF token (you might need to adjust this based on your implementation)
  private getCsrfToken(): string {
    const token = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');
    return token || '';
  }

  // Handle API errors
  private handleError(error: any): Observable<never> {
    console.error('API Error:', error);
    let errorMessage = 'An error occurred';
    
    if (error.error?.message) {
      errorMessage = error.error.message;
    } else if (error.message) {
      errorMessage = error.message;
    }

    throw new Error(errorMessage);
  }

  // Utility method to format form data
  formatAgreementData(formData: any): Partial<Agreement> {
    return {
      user_type: formData.user_type,
      user_group: formData.user_group,
      user_id: formData.user_id,
      sales_person_account_name: formData.sales_person_account_name,
      resellr_company_name: formData.resellr_company_name,
      resellr_name: formData.resellr_name,
      resellr_email: formData.resellr_email,
      hardware_credit_monthly: formData.hardware_credit_monthly,
      hardware_credit_annually: formData.hardware_credit_annually,
      user_created: formData.user_created,
      reseller_agreement_type: formData.reseller_agreement_type,
      sales_person_client: formData.sales_person_client,
      sales_person_promotion_type: formData.sales_person_promotion_type,
      currency_type: formData.currency_type,
      resellr_practice_name: formData.resellr_practice_name,
      resellr_contact_email: formData.resellr_contact_email,
      resellr_practice_address1: formData.resellr_practice_address1,
      resellr_practice_address2: formData.resellr_practice_address2,
      resellr_city: formData.resellr_city,
      resellr_state: formData.resellr_state,
      resellr_office_phone: formData.resellr_office_phone,
      resellr_office_website: formData.resellr_office_website,
      practice_industry: formData.practice_industry,
      multi_locations: formData.reseller_multi_locations,
      practice_ehr: formData.practice_ehr,
      sales_person_account_id: formData.sales_person_account_id,
      monthly_discnt_tech_bundle_price: formData.monthly_discnt_tech_bundle_price,
      monthly_discnt_analytic_bundle_price: formData.monthly_discnt_analytic_bundle_price,
      monthly_discnt_advanced_analytic_price: formData.monthly_discnt_advanced_analytic_price,
      annual_discnt_tech_bundle_price: formData.annual_discnt_tech_bundle_price,
      annual_discnt_analytic_bundle_price: formData.annual_discnt_analytic_bundle_price,
      annual_discnt_advanced_analytic_price: formData.annual_discnt_advanced_analytic_price,
      activation_fee: formData.activation_fee
    };
  }
}
