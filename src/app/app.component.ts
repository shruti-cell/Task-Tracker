import { Component } from '@angular/core';
import { TaskTrackerComponent } from './components/task-tracker/task-tracker.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TaskTrackerComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Task Tracker';
}

