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
  selector: 'app-completed-tasks',
  imports: [Card],
  templateUrl: './completed-tasks.html',
  styleUrl: './completed-tasks.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CompletedTasks implements OnDestroy {
  @Input() tasks: Task[] = [];

  @Output() deleteTask = new EventEmitter<string>();
  @Output() toggleDone = new EventEmitter<string>();
  @Output() updateTask = new EventEmitter<Task>();
  @Output() notify = new EventEmitter<{ message: string; type: NotificationType }>();

  get filtered(): Task[] {
    return this.tasks.filter((t) => t.completed);
  }

  ngOnDestroy(): void {
    this.notify.emit({ message: 'You left the Completed tab', type: 'info' });
  }
}
