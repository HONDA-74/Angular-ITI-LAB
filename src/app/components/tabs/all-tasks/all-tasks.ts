// all-tasks.ts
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
  selector: 'app-all-tasks',
  imports: [Card],
  templateUrl: './all-tasks.html',
  styleUrl: './all-tasks.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AllTasks implements OnDestroy {
  @Input() tasks: Task[] = [];

  @Output() deleteTask = new EventEmitter<string>();
  @Output() toggleDone = new EventEmitter<string>();
  @Output() updateTask = new EventEmitter<Task>();
  @Output() notify = new EventEmitter<{ message: string; type: NotificationType }>();

  ngOnDestroy(): void {
    this.notify.emit({ message: 'You left the All Tasks tab', type: 'info' });
  }
}
