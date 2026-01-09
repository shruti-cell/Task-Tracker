import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TaskTrackerComponent } from './task-tracker.component';
import { TaskService } from '../../services/task.service';
import { of } from 'rxjs';
import { Task } from '../../models/task.model';

describe('TaskTrackerComponent', () => {
  let component: TaskTrackerComponent;
  let fixture: ComponentFixture<TaskTrackerComponent>;
  let taskService: jasmine.SpyObj<TaskService>;

  const mockTasks: Task[] = [
    {
      id: '1',
      title: 'Test Task 1',
      completed: false,
      createdAt: new Date()
    },
    {
      id: '2',
      title: 'Test Task 2',
      completed: true,
      createdAt: new Date()
    }
  ];

  beforeEach(async () => {
    const taskServiceSpy = jasmine.createSpyObj('TaskService', ['addTask', 'toggleTask'], {
      tasks$: of(mockTasks)
    });

    await TestBed.configureTestingModule({
      imports: [TaskTrackerComponent],
      providers: [
        { provide: TaskService, useValue: taskServiceSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(TaskTrackerComponent);
    component = fixture.componentInstance;
    taskService = TestBed.inject(TaskService) as jasmine.SpyObj<TaskService>;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load tasks on init', () => {
    fixture.detectChanges();
    expect(component.allTasks.length).toBe(2);
    expect(component.displayTasks.length).toBe(2);
  });

  it('should call addTask when addTask is called', () => {
    component.newTaskTitle = 'New Task';
    component.addTask();
    expect(taskService.addTask).toHaveBeenCalledWith('New Task');
    expect(component.newTaskTitle).toBe('');
  });

  it('should not add task if title is empty', () => {
    component.newTaskTitle = '   ';
    component.addTask();
    expect(taskService.addTask).not.toHaveBeenCalled();
  });

  it('should call toggleTask when onTaskToggle is called', () => {
    component.onTaskToggle('1');
    expect(taskService.toggleTask).toHaveBeenCalledWith('1');
  });

  it('should calculate pending tasks count correctly', () => {
    component.allTasks = mockTasks;
    expect(component.pendingTasksCount).toBe(1);
  });

  it('should calculate completed tasks count correctly', () => {
    component.allTasks = mockTasks;
    expect(component.completedTasksCount).toBe(1);
  });

  it('should filter tasks by all', () => {
    component.allTasks = mockTasks;
    component.setFilter('all');
    expect(component.displayTasks.length).toBe(2);
    expect(component.activeFilter).toBe('all');
  });

  it('should filter tasks by pending', () => {
    component.allTasks = mockTasks;
    component.setFilter('pending');
    expect(component.displayTasks.length).toBe(1);
    expect(component.displayTasks[0].completed).toBe(false);
    expect(component.activeFilter).toBe('pending');
  });

  it('should filter tasks by completed', () => {
    component.allTasks = mockTasks;
    component.setFilter('completed');
    expect(component.displayTasks.length).toBe(1);
    expect(component.displayTasks[0].completed).toBe(true);
    expect(component.activeFilter).toBe('completed');
  });

  it('should switch to all filter when adding a new task', () => {
    component.activeFilter = 'pending';
    component.newTaskTitle = 'New Task';
    component.addTask();
    expect(component.activeFilter).toBe('all');
  });

  it('should return correct empty state message for all filter', () => {
    component.activeFilter = 'all';
    expect(component.emptyStateMessage).toContain('No tasks yet');
  });

  it('should return correct empty state message for pending filter', () => {
    component.activeFilter = 'pending';
    expect(component.emptyStateMessage).toContain('No pending tasks');
  });

  it('should return correct empty state message for completed filter', () => {
    component.activeFilter = 'completed';
    expect(component.emptyStateMessage).toContain('No completed tasks yet');
  });

  it('should unsubscribe on destroy', () => {
    const destroySpy = spyOn(component['destroy$'], 'next');
    const completeSpy = spyOn(component['destroy$'], 'complete');
    
    component.ngOnDestroy();
    
    expect(destroySpy).toHaveBeenCalled();
    expect(completeSpy).toHaveBeenCalled();
  });
});

