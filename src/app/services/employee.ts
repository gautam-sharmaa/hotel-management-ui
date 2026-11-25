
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

  getEmployees(): Observable<Employee[]> {
    return this.http.get<Employee[]>(`${this.config.apiBaseUrl}/api/employees`);
  }

  getEmployeeById(id: number): Observable<Employee> {
        debugger;
    return this.http.get<Employee>(`${this.config.apiBaseUrl}/${id}`);
  }

  addEmployee(employee: CreateEmployee): Observable<Employee> {
        debugger;
    return this.http.post<Employee>(this.config.apiBaseUrl, employee);
  }

  updateEmployee(id: number, employee: UpdateEmployee): Observable<void> {
        debugger;
    return this.http.put<void>(`${this.config.apiBaseUrl}/${id}`, employee);
  }

  deleteEmployee(id: number): Observable<void> {
        debugger;
    return this.http.delete<void>(`${this.config.apiBaseUrl}/${id}`);
  }
}
