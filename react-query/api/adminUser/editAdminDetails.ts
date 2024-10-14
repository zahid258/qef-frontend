import fetcher from '@/lib/axios/axiosFetcher';

interface IEditAdminDetailsRequest {
  userId: number;
  email?: string;
  password?: string;
  first_name?: string;
  last_name?: string;
  arb_first_name?: string;
  arb_last_name?: string;
  phone_number?: string;
  national_id?: string;
  occupation?: string;
}

export const editAdminDetails = async (
  {
    userId,
    email,
    password,
    first_name,
    last_name,
    arb_first_name,
    arb_last_name,
    phone_number,
    national_id,
    occupation
  }: IEditAdminDetailsRequest,
  token: string
) => {
  try {
    const response = await fetcher.patch(
      `/api/v1/super-admin/${userId}/profile`,
      {
        email,
        password,
        first_name,
        last_name,
        arb_first_name,
        arb_last_name,
        phone_number,
        national_id,
        occupation
      },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (response.status !== 200) {
      throw new Error('Failed to update admin profile');
    }

    return response.data;
  } catch (error) {
    console.error('Error updating admin profile:', error);
    throw new Error('Failed to update admin profile');
  }
};
