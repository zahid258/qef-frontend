export interface IUser {
  userId: number;
  subRoleCategoryId: number | null;
  firstName: string;
  lastName: string;
  email: string;
  regNumber: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  subRoleName?: string;
  roleCategoryName?: string;
  supervisor?: {
    user_id: number;
    first_name: string;
    last_name: string;
    email: string;
  };
}

export interface IUsersResponse {
  total: number;
  page: number;
  limit: number;
  data: IUser[];
  ok: boolean;
}
