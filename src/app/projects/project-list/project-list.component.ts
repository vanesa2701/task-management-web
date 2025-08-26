import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ProjectService } from '../../services/project.service';
import { Project } from '../../interfaces/project.interface';

@Component({
  selector: 'app-project-list',
  templateUrl: './project-list.component.html',
  styleUrls: ['./project-list.component.css'],
})
export class ProjectListComponent implements OnInit {
  projects: Project[] = [];
  searchTerm: string = '';

  constructor(private projectService: ProjectService, private router: Router) {}

  ngOnInit(): void {
    this.projectService.getAllProjects().subscribe(
      (projects: Project[]) => (this.projects = projects),
      (error: any) => console.error('Failed to fetch projects', error)
    );
  }
  loadProjects(): void {
    this.projectService.getAllProjects().subscribe(
      (projects: Project[]) => (this.projects = projects),
      (error: any) => console.error('Failed to fetch projects', error)
    );
  }
  onSearch(): void {
    if (this.searchTerm) {
      this.projectService.searchProjects(this.searchTerm).subscribe(
        (projects: Project[]) => {
          this.projects = projects;
        },
        (error: any) => {
          console.error('Failed to search projects', error);
        }
      );
    } else {
      this.loadProjects();
    }
  }

  viewDetails(id: number | undefined): void {
    if (id !== undefined) {
      this.router.navigate(['/projects/detail', id]);
    } else {
      console.error('Project ID is undefined');
    }
  }
  editProject(id: number | undefined): void {
    if (id !== undefined) {
      this.router.navigate(['/projects/edit', id]);
    } else {
      console.error('Project ID is undefined');
    }
  }

  deleteProject(id: number | undefined): void {
    if (id !== undefined) {
      if (confirm('Are you sure you want to delete this project?')) {
        this.projectService.deleteProject(id).subscribe(
          () => {
            console.log(`Project with ID ${id} deleted.`);
            this.loadProjects();
          },
          (error: any) =>
            console.error(`Failed to delete project with ID ${id}`, error)
        );
      }
    } else {
      console.error('Project ID is undefined');
    }
  }

  handleClick(project: Project): void {
    if (project.id) {
      this.viewDetails(project.id);
    } else {
      console.error('Project ID is undefined');
    }
  }

  addProject(): void {
    this.router.navigate(['/add-project']);
  }
}
