export interface ICreateUserPayload {
  email: string;
  first_name: string;
  last_name: string;
  phone_number?: string;
  national_id?: string;
  role_name?: string;
  occupation: string;
  subRoleCategoryId: number;
}

export interface ICreateUserResponse {
  message: string;
  ok: boolean;
}
