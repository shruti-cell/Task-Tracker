import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TaskItemComponent } from './task-item.component';
import { Task } from '../../models/task.model';

describe('TaskItemComponent', () => {
  let component: TaskItemComponent;
  let fixture: ComponentFixture<TaskItemComponent>;

  const mockTask: Task = {
    id: '1',
    title: 'Test Task',
    completed: false,
    createdAt: new Date('2024-01-01')
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskItemComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(TaskItemComponent);
    component = fixture.componentInstance;
    component.task = mockTask;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display task title', () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.task-title')?.textContent).toContain('Test Task');
  });

  it('should show Pending status for incomplete task', () => {
    component.task = { ...mockTask, completed: false };
    fixture.detectChanges();
    expect(component.status).toBe('Pending');
    expect(component.statusClass).toBe('pending');
  });

  it('should show Completed status for completed task', () => {
    component.task = { ...mockTask, completed: true };
    fixture.detectChanges();
    expect(component.status).toBe('Completed');
    expect(component.statusClass).toBe('completed');
  });

  it('should emit toggle event when checkbox is clicked', () => {
    spyOn(component.toggle, 'emit');
    component.onToggle();
    expect(component.toggle.emit).toHaveBeenCalledWith('1');
  });

  it('should apply strikethrough class when task is completed', () => {
    component.task = { ...mockTask, completed: true };
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const titleElement = compiled.querySelector('.task-title');
    expect(titleElement?.classList.contains('strikethrough')).toBe(true);
  });

  it('should display task creation date', () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const dateElement = compiled.querySelector('.task-date');
    expect(dateElement).toBeTruthy();
  });
});

