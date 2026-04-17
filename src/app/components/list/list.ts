import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Card } from '../card/card';
import { Task, TabId, TabOption } from '../../types';

function filterTasks(tasks: Task[], tab: TabId): Task[] {
  if (tab === 'completed') return tasks.filter((t) => t.completed);
  if (tab === 'pending') return tasks.filter((t) => !t.completed);
  return tasks;
}

@Component({
  selector: 'app-list',
  imports: [Card],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List {
  @Input() tasks: Task[] = [];

  @Output() deleteTask = new EventEmitter<string>();
  @Output() toggleDone = new EventEmitter<string>();
  @Output() updateTask = new EventEmitter<Task>();

  activeTab: TabId = 'all';

  readonly tabs: TabOption[] = [
    { id: 'all', label: 'All Tasks' },
    { id: 'pending', label: 'Pending' },
    { id: 'completed', label: 'Completed' },
  ];

  get filteredTasks(): Task[] {
    return filterTasks(this.tasks, this.activeTab);
  }

  countFor(id: TabId): number {
    if (id === 'completed') return this.tasks.filter((t) => t.completed).length;
    if (id === 'pending') return this.tasks.filter((t) => !t.completed).length;
    return this.tasks.length;
  }

  selectTab(id: TabId): void {
    this.activeTab = id;
  }

  onDelete(id: string): void {
    this.deleteTask.emit(id);
  }
  onToggle(id: string): void {
    this.toggleDone.emit(id);
  }
  onUpdate(task: Task): void {
    this.updateTask.emit(task);
  }
}
