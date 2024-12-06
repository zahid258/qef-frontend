export interface IUpdateUserProfilePayload {
  email?: string;
  firstName?: string;
  lastName?: string;
  phoneNumber?: string;
  occupation?: string;
  national_id?: string;
  arb_first_name?: string;
  arb_last_name?: string;
  nationality?: string;
  gender?: string;
  affiliation?: string;
}

export interface IUpdateUserProfileResponse {
  message: string;
  ok: boolean;
}
