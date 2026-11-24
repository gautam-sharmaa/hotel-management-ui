
export interface Employee {
  employeeId: number;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  address?: string | null;
  dateOfBirth: string;
  joiningDate: string;
  salary: number;
  departmentId: number | null; 
  departmentName?: string;
  fullName: string;
  isActive: boolean;
}
