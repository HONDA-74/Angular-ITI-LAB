import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Card } from '../../card/card';
import { Task } from '../../../types';

@Component({
  selector: 'app-all-tasks',
  imports: [Card],
  templateUrl: './all-tasks.html',   
  styleUrl: './all-tasks.css',
})
export class AllTasks {
  @Input() tasks: Task[] = [];

  @Output() deleteTask = new EventEmitter<string>();
  @Output() toggleDone = new EventEmitter<string>();
  @Output() updateTask = new EventEmitter<Task>();
}
