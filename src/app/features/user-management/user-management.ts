
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

import { Employee } from '../../models/employee';
import { CreateEmployee } from '../../models/create-employee';
import { UpdateEmployee } from '../../models/update-employee';
import { Department } from '../../models/department';

import { EmployeeService } from '../../services/employee';
import { DepartmentService } from '../../services/department';
import { ToastrService } from '@iqx-limited/ngx-toastr';

@Component({
  selector: 'app-user-management',
  imports: [CommonModule, FormsModule],
  templateUrl: './user-management.html',
  styleUrl: './user-management.css',
})
export class UserManagement implements OnInit {

  constructor(
  private employeeService: EmployeeService,
  private departmentService: DepartmentService,
  private toastr: ToastrService,
  private cdr: ChangeDetectorRef
) {}

  ngOnInit(): void {
    this.loadEmployees();
    this.loadDepartments();
  }

  employees: Employee[] = [];
  filteredEmployees: Employee[] = [];
  departments: Department[] = [];
  showDeleteModal = false;
  employeeToDelete: Employee | null = null;
  isDeleting = false;

  isEditMode = false;
  isLoading = false;
  isSaving = false;

  searchText = '';

  selectedEmployee: Employee = this.getEmptyEmployee();

  getEmptyEmployee(): Employee {
    return {
      employeeId: 0,
      firstName: '',
      lastName: '',
      fullName: '',
      email: '',
      phoneNumber: '',
      address: '',
      dateOfBirth: '',
      joiningDate: '',
      salary: 0,
      departmentId: null,
      isActive: true
    };
  }
loadEmployeess(): void {
  this.employeeService.getEmployees().subscribe(data => {
    this.employees = data;
  });
}
  // Load employee records
  loadEmployees(): void {
    debugger;
    this.isLoading = true;

    this.employeeService.getEmployees().subscribe({
      next: (response) => {
        this.employees = response;
        console.log(response);
        this.filterEmployees();
      },

      error: (error) => {
        console.error('Error loading employees:', error);
        this.toastr.error('Unable to load employees.','Error');
        this.isLoading = false;
      },

      complete: () => {
        this.isLoading = false;
      }
    });
  }

  // Load departments for dropdown
  loadDepartments(): void {
        debugger;
    this.departmentService.getDepartments().subscribe({
      next: (response) => {
        this.departments = response;
      },

      error: (error) => {
        console.error('Error loading departments:', error);
             this.toastr.error('Unable to load departments.','Error');
      }
    });
  }

  // Search
  filterEmployees(): void {
        debugger;
    const search = this.searchText.toLowerCase().trim();

    this.filteredEmployees = this.employees.filter(employee =>
      employee.firstName.toLowerCase().includes(search) ||
      employee.lastName.toLowerCase().includes(search) ||
      employee.email.toLowerCase().includes(search) ||
      employee.phoneNumber.includes(search) ||
      (employee.departmentName?.toLowerCase().includes(search) ?? false)
    );
  }

  // Add modal
  onAddEmployee(): void {
        debugger;
    this.isEditMode = false;
    this.selectedEmployee = this.getEmptyEmployee();
  }

  // Edit modal
  onEditEmployee(employee: Employee): void {
        debugger;
    this.isEditMode = true;

    this.selectedEmployee = structuredClone(employee);

    // Convert date values for HTML date inputs
    this.selectedEmployee.dateOfBirth =
      this.selectedEmployee.dateOfBirth?.substring(0, 10) ?? '';

    this.selectedEmployee.joiningDate =
      this.selectedEmployee.joiningDate?.substring(0, 10) ?? '';
  }
  onDeleteEmployee(employee: Employee): void {
    this.employeeToDelete = employee;
    this.showDeleteModal = true;
  }
  // Delete / deactivate
confirmDeleteEmployee(): void {
  debugger;
  if (!this.employeeToDelete || this.isDeleting) {
    return;
  }

  this.isDeleting = true;

  this.employeeService
    .deleteEmployee(this.employeeToDelete.employeeId)
    .subscribe({
      next: () => {
        this.toastr.success(
          'Employee deactivated successfully!',
          'Success'
        );

        this.showDeleteModal = false;
        this.employeeToDelete = null;
        this.isDeleting = false;
        this.cdr.markForCheck();

        this.loadEmployees();
      },
      error: (error) => {
        console.error(error);

        this.toastr.error(
          'Unable to deactivate employee.',
          'Error'
        );

        this.isDeleting = false;
      }
    });
}
cancelDelete(): void {
  if (this.isDeleting) {
    return;
  }

  this.showDeleteModal = false;
  this.employeeToDelete = null;
  // this.cdr.markForCheck();
}

  // Save
  onSaveEmployee(employeeForm: NgForm): void {
    debugger;
    if (employeeForm.invalid) {
      employeeForm.form.markAllAsTouched();
      return;
    }

    this.isSaving = true;

    if (!this.isEditMode) {

      const createDto: CreateEmployee = {
        firstName: this.selectedEmployee.firstName,
        lastName: this.selectedEmployee.lastName,
        email: this.selectedEmployee.email,
        phoneNumber: this.selectedEmployee.phoneNumber,
        address: this.selectedEmployee.address,
        dateOfBirth: this.selectedEmployee.dateOfBirth,
        joiningDate: this.selectedEmployee.joiningDate,
        salary: this.selectedEmployee.salary,
        departmentId: this.selectedEmployee.departmentId
      };

      this.employeeService.addEmployee(createDto).subscribe({
        next: () => {
         this.toastr.success('Employee added successfully!', 'Success');
          this.closeModal();
          this.loadEmployees();
          this.isSaving = false;
        },

        error: (error) => {
          console.error('Add employee error:', error);
           this.toastr.error(error.error?.message || 'Unable to add employee. Please try again.');
          this.isSaving = false;
        }
      });

    } else {

      const updateDto: UpdateEmployee = {
        firstName: this.selectedEmployee.firstName,
        lastName: this.selectedEmployee.lastName,
        email: this.selectedEmployee.email,
        phoneNumber: this.selectedEmployee.phoneNumber,
        address: this.selectedEmployee.address,
        dateOfBirth: this.selectedEmployee.dateOfBirth,
        joiningDate: this.selectedEmployee.joiningDate,
        salary: this.selectedEmployee.salary,
        departmentId: this.selectedEmployee.departmentId,
        isActive: this.selectedEmployee.isActive
      };

      this.employeeService.updateEmployee(
        this.selectedEmployee.employeeId,
        updateDto
      ).subscribe({
        next: () => {
           this.toastr.success('Employee updated successfully!', 'Success');
          this.closeModal();
          this.loadEmployees();
          this.isSaving = false;
        },

        error: (error) => {
          console.error('Update employee error:', error);
           this.toastr.error(error.error?.message || 'Error while updating employee.', 'Error');
          this.isSaving = false;
        }
      });
    }
  }

  // Close modal
  closeModal(): void {
        debugger;
    (document.getElementById('btnClose') as HTMLButtonElement)?.click();
  }
}
