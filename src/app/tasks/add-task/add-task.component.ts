import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Task } from '../../interfaces/task.interface';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-add-task',
  templateUrl: './add-task.component.html',
  styleUrls: ['./add-task.component.css'],
})
export class AddTaskComponent implements OnInit {
  addTaskForm: FormGroup;
  projectId: number = 0;

  constructor(
    private formBuilder: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private taskService: TaskService
  ) {
    this.addTaskForm = this.formBuilder.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      status: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    const projectIdParam = this.route.snapshot.paramMap.get('projectId');
    this.projectId = projectIdParam ? +projectIdParam : 0;
    console.log('Project ID:', this.projectId);
  }

  onSubmit(): void {
    if (this.addTaskForm.invalid) {
      return;
    }

    const newTask: Partial<Task> = {
      projectId: this.projectId,
      title: this.addTaskForm.get('title')?.value,
      description: this.addTaskForm.get('description')?.value,
      status: +this.addTaskForm.get('status')?.value,
    };

    this.taskService.addTask(newTask as Task).subscribe(
      (createdTask) => {
        console.log('Task created successfully:', createdTask);

        this.router.navigate(['/projects/detail', this.projectId]);
      },
      (error) => {
        console.error('Error creating task:', error);
      }
    );
  }
}
