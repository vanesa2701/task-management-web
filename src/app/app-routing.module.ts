import { NgModule } from '@angular/core';
import { RouterModule, Routes, ExtraOptions } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { ProjectListComponent } from './projects/project-list/project-list.component';
import { AuthGuard } from './auth/auth.guard';
import { AddProjectComponent } from './projects/add-project/add-project.component';
import { ProjectDetailComponent } from './projects/project-detail/project-detail.component';
import { EditProjectComponent } from './projects/edit-project/edit-project.component';
import { AddTaskComponent } from './tasks/add-task/add-task.component';
import { EditTaskComponent } from './tasks/edit-task/edit-task.component';

const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'add-project', component: AddProjectComponent },
  {
    path: 'projects/detail/:id',
    component: ProjectDetailComponent,
    canActivate: [AuthGuard],
  },
  {
    path: 'projects',
    component: ProjectListComponent,
    canActivate: [AuthGuard],
  },
  { path: 'projects/edit/:id', component: EditProjectComponent },
  { path: 'projects/detail/:projectId/add-task', component: AddTaskComponent },
  {
    path: 'projects/detail/:projectId/edit-task/:taskId',
    component: EditTaskComponent,
  },

  { path: '**', redirectTo: '/login' },
];
const routerOptions: ExtraOptions = {
  enableTracing: true,
};
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
