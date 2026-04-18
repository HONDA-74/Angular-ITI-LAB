import { Component } from '@angular/core';
import { AllTasks } from '../all-tasks/all-tasks';
import { Card } from '../../card/card';

@Component({
  selector: 'app-completed-tasks',
  imports: [Card],
  templateUrl: './completed-tasks.html',   
  styleUrl: './completed-tasks.css',
})
export class CompletedTasks extends AllTasks {}
