import { Component } from '@angular/core';
import { Header } from './components/header/header';
import { TaskForm } from './components/task-form/task-form';
import { List } from './components/list/list';
import { Footer } from './components/footer/footer';
import { Carousel } from './components/carousel/carousel';
import { NotificationComponent } from './components/notification/notification';
import { Task, NotificationType, Notification } from './types';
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

  addTask(task: Task): void {
    this.tasks = [...this.tasks, task];
    this.addNotification('Task added successfully!', 'success');
  }

  addNotification(message: string, type: NotificationType) {
    const id = uuidv4().split('-')[0];

    this.notifications = [...this.notifications, { id, message, type }];

    setTimeout(() => this.removeNotification(id), 3000);
  }

  removeNotification(id: string) {
    this.notifications = this.notifications.filter((n) => n.id !== id);
  }


}
