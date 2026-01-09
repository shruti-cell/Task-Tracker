import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Task } from '../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private tasksSubject = new BehaviorSubject<Task[]>([]);
  public tasks$: Observable<Task[]> = this.tasksSubject.asObservable();

  private readonly STORAGE_KEY = 'task-tracker-tasks';

  constructor() {
    this.loadTasksFromStorage();
  }

  /**
   * Add a new task to the list
   */
  addTask(title: string): void {
    if (!title || title.trim() === '') {
      return;
    }

    const newTask: Task = {
      id: this.generateId(),
      title: title.trim(),
      completed: false,
      createdAt: new Date()
    };

    const currentTasks = this.tasksSubject.value;
    const updatedTasks = [...currentTasks, newTask];
    this.updateTasks(updatedTasks);
  }

  /**
   * Toggle the completion status of a task
   */
  toggleTask(id: string): void {
    const currentTasks = this.tasksSubject.value;
    const updatedTasks = currentTasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    this.updateTasks(updatedTasks);
  }

  /**
   * Get all tasks
   */
  getTasks(): Task[] {
    return this.tasksSubject.value;
  }

  /**
   * Update tasks and persist to localStorage
   */
  private updateTasks(tasks: Task[]): void {
    this.tasksSubject.next(tasks);
    this.saveTasksToStorage(tasks);
  }

  /**
   * Generate a unique ID for tasks
   */
  private generateId(): string {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Load tasks from localStorage
   */
  private loadTasksFromStorage(): void {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (stored) {
        const tasks = JSON.parse(stored);
        // Convert date strings back to Date objects
        const tasksWithDates = tasks.map((task: any) => ({
          ...task,
          createdAt: new Date(task.createdAt)
        }));
        this.tasksSubject.next(tasksWithDates);
      }
    } catch (error) {
      console.error('Error loading tasks from storage:', error);
    }
  }

  /**
   * Save tasks to localStorage
   */
  private saveTasksToStorage(tasks: Task[]): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
      console.error('Error saving tasks to storage:', error);
    }
  }
}

