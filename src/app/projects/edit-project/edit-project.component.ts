import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ProjectService } from '../../services/project.service';
import { Project } from '../../interfaces/project.interface';

@Component({
  selector: 'app-edit-project',
  templateUrl: './edit-project.component.html',
  styleUrls: ['./edit-project.component.css'],
})
export class EditProjectComponent implements OnInit {
  projectId!: number;
  project!: Project;
  editProjectForm: FormGroup;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private formBuilder: FormBuilder,
    private projectService: ProjectService
  ) {
    this.editProjectForm = this.formBuilder.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      this.projectId = +params['id'];
      if (!isNaN(this.projectId)) {
        this.projectService.getProjectById(this.projectId).subscribe(
          (project: Project) => {
            this.project = project;

            this.editProjectForm.patchValue({
              title: project.title,
              description: project.description,
            });
          },
          (error: any) => {
            console.error('Failed to fetch project details', error);
          }
        );
      } else {
        console.error('Invalid project ID');
      }
    });
  }

  onSubmit(): void {
    if (this.editProjectForm.valid) {
      const editedProject: Project = {
        id: this.projectId,
        title: this.editProjectForm.value.title,
        description: this.editProjectForm.value.description,
        tasks: [],
      };

      this.projectService.editProject(editedProject).subscribe(
        (response: any) => {
          console.log('Project updated successfully', response);

          this.router.navigate(['/projects']);
        },
        (error: any) => {
          console.error('Failed to update project', error);
        }
      );
    } else {
      console.error('Form is invalid');
    }
  }
}
