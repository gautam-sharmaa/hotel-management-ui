
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { Employee } from '../models/employee';
import { CreateEmployee } from '../models/create-employee';
import { UpdateEmployee } from '../models/update-employee';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  private apiUrl = 'https://localhost:32769/api/Employees';

  constructor(private http: HttpClient) { }

  getEmployees(): Observable<Employee[]> {
        debugger;
    return this.http.get<Employee[]>(this.apiUrl);
  }

  getEmployeeById(id: number): Observable<Employee> {
        debugger;
    return this.http.get<Employee>(`${this.apiUrl}/${id}`);
  }

  addEmployee(employee: CreateEmployee): Observable<Employee> {
        debugger;
    return this.http.post<Employee>(this.apiUrl, employee);
  }

  updateEmployee(id: number, employee: UpdateEmployee): Observable<void> {
        debugger;
    return this.http.put<void>(`${this.apiUrl}/${id}`, employee);
  }

  deleteEmployee(id: number): Observable<void> {
        debugger;
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
