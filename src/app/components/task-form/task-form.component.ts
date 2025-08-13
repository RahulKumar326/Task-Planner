import { Component } from '@angular/core';
import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule,FormsModule], // <-- Add FormsModule here
  templateUrl: './task-form.component.html',
  styleUrl: './task-form.component.scss'
})
export class TaskFormComponent {
  title = '';
  description = '';
  day = 'Monday';

  constructor(private taskService: TaskService) {}

  addTask(): void {
    const newTask: Task = {
      id: Date.now(),
      title: this.title,
      description: this.description,
      day: this.day,
      completed: false
    };
    this.taskService.addTask(newTask);
    this.title = '';
    this.description = '';
    this.day = 'Monday';
  }
}
