import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { Project } from '../interfaces/project.interface';
import { Task } from '../interfaces/project.interface';

@Injectable({
  providedIn: 'root',
})
export class ProjectService {
  private apiUrl = 'https://localhost:7029/api/Projects';
  private tasksApiUrl = 'https://localhost:7029/api/Tasks';

  constructor(private http: HttpClient) {}

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    });
  }

  getAllProjects(): Observable<Project[]> {
    return this.http
      .get<any>(this.apiUrl, { headers: this.getAuthHeaders() })
      .pipe(
        map((response) => {
          return response.$values.map((project: any) => {
            return {
              id: project.id,
              title: project.title,
              description: project.description,
            } as Project;
          });
        }),
        catchError(this.handleError)
      );
  }

  getProjectById(id: number): Observable<Project> {
    const url = `${this.apiUrl}/${id}`;
    return this.http
      .get<Project>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError));
  }

  addProject(project: Project): Observable<Project> {
    const requestBody = {
      title: project.title,
      description: project.description,
      tasks: project.tasks || [],
    };

    return this.http
      .post<Project>(this.apiUrl, requestBody, {
        headers: this.getAuthHeaders(),
      })
      .pipe(catchError(this.handleError));
  }

  editProject(project: Project): Observable<Project> {
    const url = `${this.apiUrl}/${project.id}`;
    return this.http
      .put<Project>(url, project, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError));
  }

  deleteProject(id: number): Observable<any> {
    const url = `${this.apiUrl}/${id}`;
    return this.http
      .delete(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError));
  }

  searchProjects(searchTerm: string): Observable<Project[]> {
    const url = `${this.apiUrl}/search?searchTerm=${searchTerm}`;
    return this.http.get<any>(url, { headers: this.getAuthHeaders() }).pipe(
      map((response) => response.$values as Project[]),
      catchError(this.handleError)
    );
  }
  private handleError(error: any) {
    console.error('API Error:', error);
    return throwError('Something bad happened; please try again later.');
  }
}
