import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Task } from '../../types';

@Component({
  selector: 'app-card',
  imports: [FormsModule],
  templateUrl: './card.html',
  styleUrl: './card.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Card {
  @Input() task!: Task;

  @Output() deleteTask = new EventEmitter<string>();
  @Output() toggleDone = new EventEmitter<string>();
  @Output() updateTask = new EventEmitter<Task>();

  isEditing: boolean = false;


  editTitle = '';
  editDescription = '';
  editPriority = '';
  editDate = '';
  editCategory = '';
  editTag = '';

  get priorityClass(): string {
    return `priority-${this.task.priority}`;
  }

  get tags(): string[] {
    return this.task.tag
      ? this.task.tag
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean)
      : [];
  }

  onDelete(): void {
    this.deleteTask.emit(this.task.id);
  }

  onToggle(): void {
    this.toggleDone.emit(this.task.id);
  }

  startEdit(): void {
    this.editTitle = this.task.title;
    this.editDescription = this.task.description;
    this.editPriority = this.task.priority;
    this.editDate = this.task.date;
    this.editCategory = this.task.category;
    this.editTag = this.task.tag;
    this.isEditing = true;
  }

  cancelEdit(): void {
    this.isEditing = false;
  }

  saveEdit(): void {
    const updated: Task = {
      ...this.task,
      title: this.editTitle.trim() || this.task.title,
      description: this.editDescription.trim() || this.task.description,
      priority: (this.editPriority || this.task.priority) as Task['priority'],
      date: this.editDate || this.task.date,
      category: this.editCategory || this.task.category,
      tag: this.editTag,
    };
    this.updateTask.emit(updated);
    this.isEditing = false;
  }
}
