import { Component } from '@angular/core';
import { AllTasks } from '../all-tasks/all-tasks';
import { Card } from '../../card/card';

@Component({
  selector: 'app-pending-tasks',
  imports: [Card],
  templateUrl: './pending-tasks.html',   
  styleUrl: './pending-tasks.css',
})
export class PendingTasks extends AllTasks {}
