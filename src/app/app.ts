import { Component } from '@angular/core';
import { Header } from './components/header/header';
import { TaskForm } from './components/task-form/task-form';
import { List } from './components/list/list';
import { Footer } from './components/footer/footer';
import { Carousel } from './components/carousel/carousel';
import { NotificationType, Task, Notification } from './types';
import { NotificationComponent } from './components/notification/notification';
import { v4 as uuidv4 } from 'uuid';

@Component({
  selector: 'app-root',
  imports: [Header, TaskForm, List, Footer, Carousel, NotificationComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  tasks: Task[] = [];

  notifications: Notification[] = [];

  addNotification(message: string, type: NotificationType) {
    const id = uuidv4().split('-')[0];

    const newNotif: Notification = {
      id,
      message,
      type,
    };

    this.notifications = [...this.notifications, newNotif];

    setTimeout(() => {
      this.removeNotification(id);
    }, 3000);
  }

  removeNotification(id: string) {
    this.notifications = this.notifications.filter((n) => n.id !== id);
  }

  addTask(task: Task): void {
    this.tasks = [...this.tasks, task];
    this.addNotification('Task added successfully!', 'success');
  }

  deleteTask(id: string): void {
    const task = this.tasks.find((t) => t.id === id);
    this.tasks = this.tasks.filter((t) => t.id !== id);
    if (task) this.addNotification(`"${task.title}" deleted.`, 'warning');
  }

  toggleDone(id: string): void {
    const task = this.tasks.find((t) => t.id === id);
    this.tasks = this.tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t));
    if (task) {
      const msg = task.completed
        ? `"${task.title}" marked as pending.`
        : `"${task.title}" completed! ✓`;
      this.addNotification(msg, 'success');
    }
  }

  updateTask(updated: Task): void {
    this.tasks = this.tasks.map((t) => (t.id === updated.id ? updated : t));
    this.addNotification(`"${updated.title}" updated.`, 'info');
  }
}
