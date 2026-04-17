import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Notification } from '../../types';

@Component({
  selector: 'app-notification',
  templateUrl: './notification.html',
  styleUrl: './notification.css',
})
export class NotificationComponent {
  @Input() notifications: Notification[] = [];
  @Output() closeNotification = new EventEmitter<string>();

  dismiss(id: string): void {
    this.closeNotification.emit(id);
  }

  iconFor(type: string): string {
    switch (type) {
      case 'success': return '✓';
      case 'error': return '✗';
      case 'warning': return '⚠';
      case 'info': return 'ℹ';
      default: return '';
    }
  }

  toastClass(type: string): string {
    return `toast-${type}`;
  }
}
