export interface ICreateUserPayload {
  email: string;
  first_name: string;
  last_name: string;
  phone_number?: string;
  designation?: string;
  national_id?: string;
  affiliation?: string;
  subRoleCategoryId: string;
}

export interface ICreateUsersPayload {
  file: File;
}

export interface ICreateUserResponse {
  message: string;
  ok: boolean;
  error: Array<any>;
}
