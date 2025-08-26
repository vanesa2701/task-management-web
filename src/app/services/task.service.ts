import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Task } from '../interfaces/task.interface';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private apiUrl = 'https://localhost:7029/api/Tasks'; 

  constructor(private http: HttpClient) {}

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token'); 
    return new HttpHeaders({
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    });
  }

  getAllTasks(): Observable<Task[]> {
    return this.http
      .get<any>(this.apiUrl, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError));
  }

  getTaskById(id: number): Observable<Task> {
    const url = `${this.apiUrl}/${id}`;
    return this.http
      .get<Task>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError));
  }

  addTask(task: Task): Observable<Task> {
    const requestBody = {
      projectId: task.projectId,
      title: task.title,
      description: task.description,
      status: task.status,
    };

    return this.http
      .post<Task>(this.apiUrl, requestBody, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError));
  }

  updateTask(task: Task): Observable<Task> {
    const url = `${this.apiUrl}/${task.id}`;
    return this.http
      .put<Task>(url, task, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError));
  }

  deleteTask(id: number): Observable<void> {
    const url = `${this.apiUrl}/${id}`;
    return this.http
      .delete<void>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError));
  }

  private handleError(error: any) {
    console.error('API Error:', error);
    return throwError('Something bad happened; please try again later.');
  }
}
