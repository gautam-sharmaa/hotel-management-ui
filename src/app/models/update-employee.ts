
export interface UpdateEmployee {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  address?: string | null;
  dateOfBirth: string;
  joiningDate: string;
  salary: number;
  departmentId: number| null;
  isActive: boolean;
}
