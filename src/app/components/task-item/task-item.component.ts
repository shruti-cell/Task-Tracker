import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task, TaskStatus } from '../../models/task.model';

@Component({
  selector: 'app-task-item',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-item.component.html',
  styleUrls: ['./task-item.component.css']
})
export class TaskItemComponent {
  @Input() task!: Task;
  @Output() toggle = new EventEmitter<string>();

  get status(): TaskStatus {
    return this.task.completed ? 'Completed' : 'Pending';
  }

  get statusClass(): string {
    return this.task.completed ? 'completed' : 'pending';
  }

  onToggle(): void {
    this.toggle.emit(this.task.id);
  }
}

