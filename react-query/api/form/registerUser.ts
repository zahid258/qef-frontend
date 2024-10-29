import fetcher from '@/lib/axios/axiosFetcher';

interface RegisterUserPayload {
  email: string;
  first_name: string;
  last_name: string;
  arb_first_name?: string;
  arb_last_name?: string;
  phone_number?: string;
  occupation?: string;
  national_id?: string;
  roleCategoryId: string;
  subRoleCategoryId: string;
}

export const registerUser = async (data: RegisterUserPayload) => {
  const response = await fetcher.post(
    `/api/v1/form/${data.roleCategoryId}/register-user`,
    {
      email: data.email,
      first_name: data.first_name,
      last_name: data.last_name,
      arb_first_name: data.arb_first_name,
      arb_last_name: data.arb_last_name,
      phone_number: data.phone_number,
      occupation: data.occupation,
      national_id: data.national_id,
      subRoleCategoryId: data.subRoleCategoryId
    }
  );

  return response.data;
};
