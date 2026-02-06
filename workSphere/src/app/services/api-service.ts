import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Auth } from './auth.service';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private baseUrl = 'http://localhost:3000/api'; // backend URL

  constructor(private http: HttpClient, private auth: Auth) {}

  // GET example: get all users
  getNumberOfData(): Observable<any> {
    return this.http.get(`${this.baseUrl}/countData`, {
      headers: { Authorization: `Bearer ${this.auth.getAccessToken()}` },
      withCredentials: true
    });
  }

  getRecentLog(): Observable<any>{
    return this.http.get(`${this.baseUrl}/recentActivity`, {
      headers: { Authorization: `Bearer ${this.auth.getAccessToken()}` },
      withCredentials: true
    });
  }

    getDepartment(): Observable<any>{
    return this.http.get(`${this.baseUrl}/getDepartment`, {
      headers: { Authorization: `Bearer ${this.auth.getAccessToken()}` },
      withCredentials: true
    });
  }

  getReportSummary(): Observable<any>{
    return this.http.get(`${this.baseUrl}/getReportSummary`, {
      headers: { Authorization: `Bearer ${this.auth.getAccessToken()}` },
      withCredentials: true
    });
  }

  getTaskSummary(): Observable<any>{
    return this.http.get(`${this.baseUrl}/getTaskSummary`, {
      headers: { Authorization: `Bearer ${this.auth.getAccessToken()}` },
      withCredentials: true
    });
  }

  getProject(data: {department_name: string}): Observable<any>{
    return this.http.get(`${this.baseUrl}/getProjects`, {
      params: {department_name: data.department_name},
      headers: { Authorization: `Bearer ${this.auth.getAccessToken()}` },
      withCredentials: true
    });
  }

    updateProject(data: {}): Observable<any> {
    return this.http.post(`${this.baseUrl}/updateProject`, data, {
      headers: { Authorization: `Bearer ${this.auth.getAccessToken()}` },
      withCredentials: true
    });
  }

    updateTask(data: {}): Observable<any> {
    return this.http.post(`${this.baseUrl}/updateTask`, data, {
      headers: { Authorization: `Bearer ${this.auth.getAccessToken()}` },
      withCredentials: true
    });
  }

  // POST example: create new user
  createUser(data: {}): Observable<any> {
    return this.http.post(`${this.baseUrl}/createEmployee`, data, {
      headers: { Authorization: `Bearer ${this.auth.getAccessToken()}` },
      withCredentials: true
    });
  }

   createproject(data: {}): Observable<any> {
    return this.http.post(`${this.baseUrl}/createProject`, data, {
      headers: { Authorization: `Bearer ${this.auth.getAccessToken()}` },
      withCredentials: true
    });
  }

   createTask(data: {}): Observable<any> {
    return this.http.post(`${this.baseUrl}/createTask`, data, {
      headers: { Authorization: `Bearer ${this.auth.getAccessToken()}` },
      withCredentials: true
    });
  }

  getTask(data: {department: string}): Observable<any> {
    return this.http.get(`${this.baseUrl}/getTask`, {
      params: {department: data.department},
      headers: {Authorization: `Bearer ${this.auth.getAccessToken()}`},
      withCredentials: true
    });
  }

  getEmployee(data: {department_name: string}): Observable<any> {
    return this.http.get(`${this.baseUrl}/getAllEmployee`, {
      params:  {department_name: data.department_name},
      headers: {Authorization: `Bearer ${this.auth.getAccessToken()}`},
      withCredentials: true
    });
  }

      authMe(): Observable<any> {
    return this.http.get(`${this.baseUrl}/authMe`, {
      headers: {Authorization: `Bearer ${this.auth.getAccessToken()}`},
      withCredentials: true 
    })
  }

}
