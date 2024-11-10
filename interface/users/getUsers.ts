import { IUser } from '../role-categories/getRoleCategories';

export interface IUsersResponse {
  total: number;
  page: number;
  limit: number;
  data: IUser[];
  ok: boolean;
}

export interface ISingleUserResponse {
  user: IUser;
  ok: boolean;
}
