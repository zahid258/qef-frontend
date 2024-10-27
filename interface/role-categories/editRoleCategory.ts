export interface IAdmin {
  user_id: number;
  first_name: string;
  last_name: string;
  email: string;
}

export interface IRoleCategoryData {
  roleCategoryId: number;
  engName: string;
  arbName: string;
  admins: IAdmin[];
}

export interface IEditRoleCategoryResponse {
  statusCode: number;
  body: {
    message: string;
    data: IRoleCategoryData;
  };
}
