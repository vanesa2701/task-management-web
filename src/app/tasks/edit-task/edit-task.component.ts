import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Task } from '../../interfaces/task.interface';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-edit-task',
  templateUrl: './edit-task.component.html',
  styleUrls: ['./edit-task.component.css'],
})
export class EditTaskComponent implements OnInit {
  taskId!: number;
  task: Task | undefined;
  editTaskForm: FormGroup;

  statusOptions = [
    { value: 0, label: 'To Do' },
    { value: 1, label: 'In Progress' },
    { value: 2, label: 'Done' },
  ];

  constructor(
    private formBuilder: FormBuilder,
    private route: ActivatedRoute,
    private taskService: TaskService,
    private router: Router
  ) {
    this.editTaskForm = this.formBuilder.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      status: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      this.taskId = +params['taskId'];
      if (!isNaN(this.taskId)) {
        this.taskService.getTaskById(this.taskId).subscribe(
          (task: Task) => {
            this.task = task;
            this.initializeForm(task);
          },
          (error: any) => {
            console.error('Failed to fetch task details', error);
          }
        );
      } else {
        console.error('Invalid task ID');
      }
    });
  }

  initializeForm(task: Task): void {
    if (task) {
      this.editTaskForm.patchValue({
        title: task.title,
        description: task.description,
        status: task.status,
      });
    }
  }

  onSubmit(): void {
    if (this.editTaskForm.valid) {
      const updatedTask: Task = {
        id: this.taskId,
        projectId: this.task ? this.task.projectId : 0,
        title: this.editTaskForm.value.title,
        description: this.editTaskForm.value.description,
        status: +this.editTaskForm.value.status,
      };

      this.taskService.updateTask(updatedTask).subscribe(
        (response: Task) => {
          console.log('Task updated successfully', response);

          if (this.task && this.task.projectId) {
            this.router.navigate(['/projects/detail', this.task.projectId]);
          } else {
            console.error('Unable to determine project ID for redirection');
          }
        },
        (error: any) => {
          console.error('Failed to update task', error);
        }
      );
    } else {
      console.error('Form is invalid');
    }
  }
}
