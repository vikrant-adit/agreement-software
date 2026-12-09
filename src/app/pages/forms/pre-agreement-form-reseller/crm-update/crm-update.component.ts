import { Component } from '@angular/core';
import { CrmService } from '../../services/crm.service';

@Component({
  selector: 'app-crm-update',
  template: `
    <div class="crm-update-container">
      <h2>Update CRM Data</h2>
      
      <div class="form-group">
        <label for="locationId">Location ID:</label>
        <input type="text" id="locationId" [(ngModel)]="locationId" class="form-control">
      </div>

      <div class="form-group">
        <label for="agreementId">Agreement ID:</label>
        <input type="text" id="agreementId" [(ngModel)]="agreementId" class="form-control">
      </div>

      <button (click)="updateCrmData()" [disabled]="isLoading">
        {{ isLoading ? 'Updating...' : 'Update CRM Data' }}
      </button>

      <div *ngIf="error" class="error-message">
        {{ error }}
      </div>

      <div *ngIf="success" class="success-message">
        CRM data updated successfully!
      </div>
    </div>
  `,
  styles: [`
    .crm-update-container {
      max-width: 600px;
      margin: 20px auto;
      padding: 20px;
    }
    .form-group {
      margin-bottom: 15px;
    }
    .form-control {
      width: 100%;
      padding: 8px;
      margin-top: 5px;
    }
    button {
      padding: 10px 20px;
      background-color: #007bff;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
    }
    button:disabled {
      background-color: #ccc;
    }
    .error-message {
      color: red;
      margin-top: 10px;
    }
    .success-message {
      color: green;
      margin-top: 10px;
    }
  `]
})
export class CrmUpdateComponent {
  locationId: string = '';
  agreementId: string = '';
  isLoading: boolean = false;
  error: string = '';
  success: boolean = false;

  constructor(private crmService: CrmService) {}

  updateCrmData() {
    if (!this.locationId || !this.agreementId) {
      this.error = 'Please provide both Location ID and Agreement ID';
      return;
    }

    this.isLoading = true;
    this.error = '';
    this.success = false;

    this.crmService.updateCrmData(this.locationId, this.agreementId)
      .subscribe({
        next: (response) => {
          this.isLoading = false;
          this.success = true;
          console.log('CRM data updated:', response);
        },
        error: (err) => {
          this.isLoading = false;
          this.error = err.error?.message || 'An error occurred while updating CRM data';
          console.error('Error updating CRM data:', err);
        }
      });
  }
} 