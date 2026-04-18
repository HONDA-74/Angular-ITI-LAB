import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Task } from '../../types';
import { AllTasks } from '../tabs/all-tasks/all-tasks';
import { PendingTasks } from '../tabs/pending-tasks/pending-tasks';
import { CompletedTasks } from '../tabs/completed-tasks/completed-tasks';

@Component({
  selector: 'app-list',
  imports: [AllTasks, PendingTasks, CompletedTasks],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List {
  @Input() tasks: Task[] = [];

  @Output() tasksChange = new EventEmitter<Task[]>();
  @Output() notify = new EventEmitter<{ message: string; type: any }>();

  activeTab: 'all' | 'pending' | 'completed' = 'all';

  tabs = [
    { id: 'all', label: 'All Tasks' },
    { id: 'pending', label: 'Pending' },
    { id: 'completed', label: 'Completed' },
  ];

  selectTab(id: any) {
    this.activeTab = id;
  }

  onDelete(id: string) {
    const task = this.tasks.find((t) => t.id === id);
    const updated = this.tasks.filter((t) => t.id !== id);

    this.tasksChange.emit(updated);

    if (task) {
      this.notify.emit({ message: `"${task.title}" deleted`, type: 'warning' });
    }
  }

  onToggle(id: string) {
    const task = this.tasks.find((t) => t.id === id);

    const updated = this.tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t));

    this.tasksChange.emit(updated);

    if (task) {
      const msg = task.completed ? `"${task.title}" pending` : `"${task.title}" completed ✓`;

      this.notify.emit({ message: msg, type: 'success' });
    }
  }

  onUpdate(task: Task) {
    const updated = this.tasks.map((t) => (t.id === task.id ? task : t));

    this.tasksChange.emit(updated);
    this.notify.emit({ message: `"${task.title}" updated`, type: 'info' });
  }

  getAllCount(): number {
    return this.tasks.length;
  }

  getPendingCount(): number {
    return this.tasks.filter((t) => !t.completed).length;
  }

  getCompletedCount(): number {
    return this.tasks.filter((t) => t.completed).length;
  }
}
