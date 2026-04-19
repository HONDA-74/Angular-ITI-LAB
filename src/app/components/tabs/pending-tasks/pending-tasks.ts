// pending-tasks.ts
import {
  Component,
  Input,
  Output,
  EventEmitter,
  OnDestroy,
  ChangeDetectionStrategy,
} from '@angular/core';
import { Card } from '../../card/card';
import { Task, NotificationType } from '../../../types';

@Component({
  selector: 'app-pending-tasks',
  imports: [Card],
  templateUrl: './pending-tasks.html',
  styleUrl: './pending-tasks.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PendingTasks implements OnDestroy {
  @Input() tasks: Task[] = [];

  @Output() deleteTask = new EventEmitter<string>();
  @Output() toggleDone = new EventEmitter<string>();
  @Output() updateTask = new EventEmitter<Task>();
  @Output() notify = new EventEmitter<{ message: string; type: NotificationType }>();

  get filtered(): Task[] {
    return this.tasks.filter((t) => !t.completed);
  }

  ngOnDestroy(): void {
    this.notify.emit({ message: 'You left the Pending tab', type: 'info' });
  }
}
