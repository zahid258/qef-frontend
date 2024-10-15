import fetcher from '@/lib/axios/axiosFetcher';

interface ISingleUserResponse {
  first_name: string;
  last_name: string;
  created_on: string;
  role: string;
  email: string;
  ok: boolean;
}

export const getUserByEmail = async (
  token: string,
  email: string
): Promise<ISingleUserResponse> => {
  try {
    const response = await fetcher.post<ISingleUserResponse>(
      '/api/v1/super-admin/get-user-by-email',
      { email },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (response.status !== 200) {
      throw new Error('Failed to fetch user details');
    }

    return response.data;
  } catch (error) {
    console.error('Error fetching user details:', error);
    throw new Error('Failed to fetch user details');
  }
};
