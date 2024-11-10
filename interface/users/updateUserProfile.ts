export interface IUpdateUserProfilePayload {
  email?: string;
  first_name?: string;
  last_name?: string;
  phone_number?: string;
  occupation?: string;
  national_id?: string;
}

export interface IUpdateUserProfileResponse {
  message: string;
  ok: boolean;
}
