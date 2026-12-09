import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface ConfirmationModalData {
  title: string;
  message: string;
  showTextarea?: boolean;
  textareaPlaceholder?: string;
  textareaValue?: string;
  confirmText?: string;
  cancelText?: string;
  confirmButtonClass?: string;
  cancelButtonClass?: string;
}

@Component({
  selector: 'app-confirmation-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './confirmation-modal.component.html',
  styleUrls: ['./confirmation-modal.component.scss']
})
export class ConfirmationModalComponent implements OnInit {
  @Input() isOpen = false;
  @Input() data: ConfirmationModalData = {
    title: 'Confirm Action',
    message: 'Are you sure?',
    confirmText: 'Yes',
    cancelText: 'No',
    confirmButtonClass: 'button',
    cancelButtonClass: 'button'
  };
  @Output() confirmed = new EventEmitter<string>();
  @Output() cancelled = new EventEmitter<void>();
  @Output() closed = new EventEmitter<void>();

  textareaValue = '';

  ngOnInit(): void {
    this.textareaValue = this.data.textareaValue || '';
  }

  onConfirm(): void {
    this.confirmed.emit(this.textareaValue);
    this.close();
  }

  onCancel(): void {
    this.cancelled.emit();
    this.close();
  }

  onClose(): void {
    this.closed.emit();
    this.close();
  }

  private close(): void {
    this.isOpen = false;
    this.textareaValue = '';
  }

  // Handle escape key
  onKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      this.onClose();
    }
  }

  // Handle backdrop click
  onBackdropClick(event: Event): void {
    if (event.target === event.currentTarget) {
      this.onClose();
    }
  }
}
