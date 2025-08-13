
import { Component, OnInit } from '@angular/core';
import { TaskService } from './services/task.service';
import { Task } from './models/task.model';
import { TaskFormComponent } from "./components/task-form/task-form.component";
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  standalone: true, // <-- Make sure this is present
  imports: [CommonModule,TaskFormComponent, FormsModule] // <-- Import TaskFormComponent here
})
export class AppComponent implements OnInit {
  days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  tasks: Task[] = [];

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.tasks = this.taskService.getTasks();
  }

  getTasksForDay(day: string): Task[] {
    return this.tasks.filter(task => task.day === day);
  }

  markComplete(task: Task): void {
    task.completed = true;
    this.taskService.updateTask(task);
  }

  deleteTask(id: number): void {
    this.taskService.deleteTask(id);
    this.tasks = this.taskService.getTasks();
  }
}
