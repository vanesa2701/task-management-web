import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ProjectService } from '../../services/project.service';

@Component({
  selector: 'app-add-project',
  templateUrl: './add-project.component.html',
  styleUrls: ['./add-project.component.css']
})
export class AddProjectComponent {
  addProjectForm: FormGroup;

  constructor(private fb: FormBuilder, private projectService: ProjectService, private router: Router) {
    this.addProjectForm = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.addProjectForm.valid) {
      this.projectService.addProject(this.addProjectForm.value).subscribe(
        response => {
          this.router.navigate(['/projects']);
        },
        error => {
          console.error('Error adding project:', error);
        }
      );
    }
  }
}
