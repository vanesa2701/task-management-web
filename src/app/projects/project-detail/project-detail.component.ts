import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProjectService } from '../../services/project.service';
import { TaskService } from '../../services/task.service';
import { Project, Task } from '../../interfaces/project.interface';

@Component({
  selector: 'app-project-detail',
  templateUrl: './project-detail.component.html',
  styleUrls: ['./project-detail.component.css'],
})
export class ProjectDetailComponent implements OnInit {
  project!: Project;
  tasks: Task[] = [];
  filteredTasks: Task[] = [];
  projectId!: number;
  selectedStatus: string = '';

  statusMapping: { [key: number]: string } = {
    0: 'To Do',
    1: 'In Progress',
    2: 'Done',
  };

  constructor(
    private route: ActivatedRoute,
    private projectService: ProjectService,
    private taskService: TaskService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      const id = +params['id'];
      if (!isNaN(id)) {
        this.projectService.getProjectById(id).subscribe(
          (project: Project) => {
            this.project = project;
            if (
              project.tasks &&
              Array.isArray((project.tasks as any).$values)
            ) {
              this.tasks = (project.tasks as any).$values;
            } else {
              this.tasks = project.tasks as Task[];
            }
            this.filteredTasks = this.tasks;
          },
          (error: any) => {
            console.error('Failed to fetch project details', error);
          }
        );
        this.projectId = id;
      } else {
        console.error('Invalid project ID');
      }
    });
  }

  navigateToAddTask(): void {
    if (this.projectId) {
      this.router.navigate(['/projects/detail', this.projectId, 'add-task']);
    } else {
      console.error('Project ID is not defined');
    }
  }

  addTask(): void {
    if (this.project?.id) {
      this.router.navigate(['/projects', this.project.id, 'tasks', 'add']);
    }
  }

  editTask(taskId: number): void {
    this.router.navigate([
      '/projects/detail',
      this.projectId,
      'edit-task',
      taskId,
    ]);
  }

  deleteTask(taskId: number): void {
    if (this.project) {
      this.taskService.deleteTask(taskId).subscribe(
        () => {
          if (this.tasks) {
            this.tasks = this.tasks.filter((task) => task.id !== taskId);
            this.filterTasks();
          }
        },
        (error: any) => {
          console.error('Failed to delete task', error);
        }
      );
    }
  }

  filterTasks(): void {
    if (this.selectedStatus === '') {
      this.filteredTasks = this.tasks;
    } else {
      const status = parseInt(this.selectedStatus, 10);
      this.filteredTasks = this.tasks.filter((task) => task.status === status);
    }
  }

  getStatusName(status: number): string {
    return this.statusMapping[status] || 'Unknown Status';
  }
}
