import { ChangeDetectionStrategy, Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Task, AppError, NotificationType } from '../../types';
import { v4 as uuidv4 } from 'uuid';

function generateShortId(): string {
  return uuidv4().split('-')[0];
}

@Component({
  selector: 'app-task-form',
  imports: [FormsModule],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css',
  changeDetection : ChangeDetectionStrategy.OnPush
})
export class TaskForm {
  title = '';
  description = '';
  priority = 'medium';
  date = '';
  category = 'work';
  tag = '';

  error: AppError = { message: '', state: false };

  @Output() sendTaskToParent = new EventEmitter<Task>();

  @Output() notify = new EventEmitter<{ message: string; type: NotificationType }>();

  onSubmit(event: Event): void {
    event.preventDefault();
    this.error = { message: '', state: false };

    if (!this.title.trim()) {
      this.error = { message: 'Title is required.', state: true };
      this.notify.emit({ message: 'Please fill in the title.', type: 'error' });
      return;
    }
    if (!this.description.trim()) {
      this.error = { message: 'Description is required.', state: true };
      this.notify.emit({ message: 'Please fill in the description.', type: 'error' });
      return;
    }
    if (!this.date) {
      this.error = { message: 'Due date is required.', state: true };
      this.notify.emit({ message: 'Please select a due date.', type: 'error' });
      return;
    }
    if (!this.tag.trim()) {
      this.error = { message: 'At least one tag is required.', state: true };
      this.notify.emit({ message: 'Please add at least one tag.', type: 'error' });
      return;
    }

    const newTask: Task = {
      id: generateShortId(),
      title: this.title.trim(),
      description: this.description.trim(),
      priority: this.priority as Task['priority'],
      date: this.date,
      category: this.category,
      tag: this.tag.trim(),
      completed: false,
    };

    console.log(newTask);

    this.sendTaskToParent.emit(newTask);
    this.resetForm();
  }

  private resetForm(): void {
    this.title = '';
    this.description = '';
    this.priority = 'medium';
    this.date = '';
    this.category = 'work';
    this.tag = '';
  }
}
