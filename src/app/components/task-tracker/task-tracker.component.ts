import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subject, takeUntil } from 'rxjs';
import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task.model';
import { TaskItemComponent } from '../task-item/task-item.component';

export type FilterType = 'all' | 'pending' | 'completed';

@Component({
  selector: 'app-task-tracker',
  standalone: true,
  imports: [CommonModule, FormsModule, TaskItemComponent],
  templateUrl: './task-tracker.component.html',
  styleUrls: ['./task-tracker.component.css']
})
export class TaskTrackerComponent implements OnInit, OnDestroy {
  allTasks: Task[] = [];
  filteredTasks: Task[] = [];
  newTaskTitle: string = '';
  activeFilter: FilterType = 'all';
  private destroy$ = new Subject<void>();

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.taskService.tasks$
      .pipe(takeUntil(this.destroy$))
      .subscribe(tasks => {
        this.allTasks = tasks;
        this.applyFilter();
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  addTask(): void {
    if (this.newTaskTitle.trim()) {
      this.taskService.addTask(this.newTaskTitle);
      this.newTaskTitle = '';
      // Switch to 'all' tab when adding a new task
      if (this.activeFilter !== 'all') {
        this.setFilter('all');
      }
    }
  }

  onTaskToggle(id: string): void {
    this.taskService.toggleTask(id);
  }

  setFilter(filter: FilterType): void {
    this.activeFilter = filter;
    this.applyFilter();
  }

  private applyFilter(): void {
    switch (this.activeFilter) {
      case 'pending':
        this.filteredTasks = this.allTasks.filter(task => !task.completed);
        break;
      case 'completed':
        this.filteredTasks = this.allTasks.filter(task => task.completed);
        break;
      default:
        this.filteredTasks = this.allTasks;
        break;
    }
  }

  get totalTasksCount(): number {
    return this.allTasks.length;
  }

  get pendingTasksCount(): number {
    return this.allTasks.filter(task => !task.completed).length;
  }

  get completedTasksCount(): number {
    return this.allTasks.filter(task => task.completed).length;
  }

  get displayTasks(): Task[] {
    return this.filteredTasks;
  }

  get isEmpty(): boolean {
    return this.displayTasks.length === 0;
  }

  get emptyStateMessage(): string {
    switch (this.activeFilter) {
      case 'pending':
        return 'No pending tasks. Great job!';
      case 'completed':
        return 'No completed tasks yet.';
      default:
        return 'No tasks yet. Add your first task above to get started!';
    }
  }
}

