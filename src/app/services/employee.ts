import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { Employee } from '../models/employee';
import { CreateEmployee } from '../models/create-employee';
import { UpdateEmployee } from '../models/update-employee';
import { ConfigService } from '../core/services/config';

@Injectable({ providedIn: 'root' })
export class EmployeeService {

  private http = inject(HttpClient);
  private config = inject(ConfigService);

  private get employeesUrl(): string {
    return `${this.config.apiBaseUrl}/api/employees`;
  }

  getEmployees(): Observable<Employee[]> {
    return this.http.get<Employee[]>(this.employeesUrl);
  }

  getEmployeeById(id: number): Observable<Employee> {
    return this.http.get<Employee>(`${this.employeesUrl}/${id}`);
  }

  addEmployee(employee: CreateEmployee): Observable<Employee> {
    return this.http.post<Employee>(this.employeesUrl, employee);
  }

  updateEmployee(id: number, employee: UpdateEmployee): Observable<void> {
    return this.http.put<void>(`${this.employeesUrl}/${id}`, employee);
  }

  deleteEmployee(id: number): Observable<void> {
    return this.http.delete<void>(`${this.employeesUrl}/${id}`);
  }
}