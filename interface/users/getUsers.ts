import { IUser } from '../role-categories/getRoleCategories';

export interface IUsersResponse {
  totalItems: number;
  totalPages: number;
  currentPage: number;
  data: IUser[];
  ok: boolean;
}

export interface ISingleUserResponse {
  user: IUser;
  ok: boolean;
}
