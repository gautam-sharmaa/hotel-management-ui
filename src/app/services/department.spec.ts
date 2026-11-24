import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';

import { DepartmentService } from './department';


describe('DepartmentService', () => {

  let service: DepartmentService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient()
      ]
    });

    service = TestBed.inject(DepartmentService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

});

