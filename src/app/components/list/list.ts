import {
  Component,
  Input,
  Output,
  EventEmitter,
  OnChanges,
  SimpleChanges,
  ChangeDetectionStrategy,
} from '@angular/core';
import { Task, NotificationType } from '../../types';
import { AllTasks } from '../tabs/all-tasks/all-tasks';
import { PendingTasks } from '../tabs/pending-tasks/pending-tasks';
import { CompletedTasks } from '../tabs/completed-tasks/completed-tasks';

@Component({
  selector: 'app-list',
  imports: [AllTasks, PendingTasks, CompletedTasks],
  templateUrl: './list.html',
  styleUrl: './list.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class List implements OnChanges {
  @Input() task: Task | null = null;

  @Output() notify = new EventEmitter<{ message: string; type: NotificationType }>();

  tasks: Task[] = [];

  activeTab: 'all' | 'pending' | 'completed' = 'all';

  tabs = [
    { id: 'all', label: 'All Tasks' },
    { id: 'pending', label: 'Pending' },
    { id: 'completed', label: 'Completed' },
  ] as const;

  ngOnChanges(changes: SimpleChanges) {
    const change = changes['task'];

    if (!change || change.currentValue === null) return;

    const incoming: Task = change.currentValue;

    this.tasks = [...this.tasks, incoming];
    this.notify.emit({ message: `"${incoming.title}" created`, type: 'success' });
  }

  selectTab(id: 'all' | 'pending' | 'completed') {
    this.activeTab = id;
  }

  onDelete(id: string) {
    const target = this.tasks.find((t) => t.id === id);
    if (!target) return;

    this.tasks = this.tasks.filter((t) => t.id !== id);
    this.notify.emit({ message: `"${target.title}" deleted`, type: 'warning' });
  }

  onToggle(id: string) {
    const target = this.tasks.find((t) => t.id === id);
    if (!target) return;

    this.tasks = this.tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t));

    const msg = target.completed
      ? `"${target.title}" marked as pending`
      : `"${target.title}" completed ✓`;

    this.notify.emit({ message: msg, type: 'success' });
  }

  onUpdate(updated: Task) {
    this.tasks = this.tasks.map((t) => (t.id === updated.id ? updated : t));
    this.notify.emit({ message: `"${updated.title}" updated`, type: 'info' });
  }

  get allCount(): number {
    return this.tasks.length;
  }
  get pendingCount(): number {
    return this.tasks.filter((t) => !t.completed).length;
  }
  get completedCount(): number {
    return this.tasks.filter((t) => t.completed).length;
  }
}
