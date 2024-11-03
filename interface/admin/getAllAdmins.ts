export interface IAdminUser {
  user_id: number;
  email: string;
  first_name: string;
  last_name: string;
  status: string;
  created_at: string;
  roleCategories: Array<{
    id: number;
    name: string;
    subRoleCount: number;
  }>;
}

export interface IAdminUsersResponse {
  adminUsers: {
    total: number;
    page: number;
    limit: number;
    data: IAdminUser[];
  };
  ok: boolean;
}
