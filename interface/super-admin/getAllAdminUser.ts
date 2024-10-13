// interface/super-admin/getAllAdminUser.ts

export interface IRole {
  role_id: number;
  name: string;
  description: string;
  created_at: string;
  updated_at: string;
}

export interface IAdminUser {
  user_id: number;
  parent_id: number | null;
  email: string;
  first_name: string;
  last_name: string;
  arb_first_name: string;
  arb_last_name: string;
  phone_number: string;
  occupation: string;
  national_id: string;
  status: string;
  reg_number: string | null;
  created_at: string;
  updated_at: string;
  created_by: number | null;
  updated_by: number | null;
  roles: IRole[];
}

export interface IAdminUserResponse {
  adminUsers: IAdminUser[];
  ok: boolean;
}
