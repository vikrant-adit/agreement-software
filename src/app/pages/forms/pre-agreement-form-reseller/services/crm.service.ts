import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CrmService {
  private apiUrl = `${environment.apiUrl}/crm`;

  constructor(private http: HttpClient) { }

  updateCrmData(locationId: string, agreementId: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/update-crm-data`, {
      location_id: locationId,
      agreement_id: agreementId
    });
  }
} 