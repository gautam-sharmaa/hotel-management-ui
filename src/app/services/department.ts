

import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { Department } from '../models/department';

@Injectable({
  providedIn: 'root'
})
export class DepartmentService {

  private apiUrl = 'https://localhost:32769/api/Departments';

  constructor(private http: HttpClient) { }

  getDepartments(): Observable<Department[]> {
        debugger;
    return this.http.get<Department[]>(this.apiUrl);
  }
}
