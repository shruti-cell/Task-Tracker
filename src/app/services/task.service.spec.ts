import { TestBed } from '@angular/core/testing';
import { TaskService } from './task.service';
import { Task } from '../models/task.model';

describe('TaskService', () => {
  let service: TaskService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TaskService);
    // Clear localStorage before each test
    localStorage.clear();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should add a task', (done) => {
    service.tasks$.subscribe(tasks => {
      if (tasks.length > 0) {
        expect(tasks[0].title).toBe('Test Task');
        expect(tasks[0].completed).toBe(false);
        done();
      }
    });

    service.addTask('Test Task');
  });

  it('should not add empty task', () => {
    const initialTasks = service.getTasks();
    service.addTask('');
    service.addTask('   ');
    expect(service.getTasks().length).toBe(initialTasks.length);
  });

  it('should trim task title', (done) => {
    service.tasks$.subscribe(tasks => {
      if (tasks.length > 0 && tasks[0].title === 'Trimmed Task') {
        expect(tasks[0].title).toBe('Trimmed Task');
        done();
      }
    });

    service.addTask('  Trimmed Task  ');
  });

  it('should toggle task completion', () => {
    service.addTask('Test Task');
    const tasks = service.getTasks();
    const taskId = tasks[0].id;

    expect(tasks[0].completed).toBe(false);
    service.toggleTask(taskId);
    expect(service.getTasks()[0].completed).toBe(true);
    service.toggleTask(taskId);
    expect(service.getTasks()[0].completed).toBe(false);
  });

  it('should generate unique IDs', () => {
    service.addTask('Task 1');
    service.addTask('Task 2');
    const tasks = service.getTasks();
    expect(tasks[0].id).not.toBe(tasks[1].id);
  });

  it('should persist tasks to localStorage', () => {
    service.addTask('Persisted Task');
    const stored = localStorage.getItem('task-tracker-tasks');
    expect(stored).toBeTruthy();
    const tasks = JSON.parse(stored!);
    expect(tasks.length).toBeGreaterThan(0);
    expect(tasks[0].title).toBe('Persisted Task');
  });

  it('should load tasks from localStorage', () => {
    const mockTasks: Task[] = [
      {
        id: '1',
        title: 'Loaded Task',
        completed: false,
        createdAt: new Date()
      }
    ];
    localStorage.setItem('task-tracker-tasks', JSON.stringify(mockTasks));

    const newService = new TaskService();
    const tasks = newService.getTasks();
    expect(tasks.length).toBe(1);
    expect(tasks[0].title).toBe('Loaded Task');
  });

  it('should handle localStorage errors gracefully', () => {
    spyOn(localStorage, 'getItem').and.throwError('Storage error');
    expect(() => new TaskService()).not.toThrow();
  });

  it('should return tasks observable', (done) => {
    service.tasks$.subscribe(tasks => {
      expect(Array.isArray(tasks)).toBe(true);
      done();
    });
  });
});

