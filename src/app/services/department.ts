

import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { Department } from '../models/department';

import { ConfigService } from '../core/services/config';

@Injectable({ providedIn: 'root' })
export class DepartmentService {
private http = inject(HttpClient);
  private config = inject(ConfigService);

  
  getDepartments(): Observable<Department[]> {
    return this.http.get<Department[]>(`${this.config.apiBaseUrl}/api/Departments`);
  }
}
