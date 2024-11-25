import fetcher from '@/lib/axios/axiosFetcher';

interface IVerifyUserPasswordResponse {
  ok: boolean;
  message: string;
}

export const verifyUserPassword = async (
  token: string,
  email: string,
  password: string
): Promise<IVerifyUserPasswordResponse> => {
  try {
    const response = await fetcher.post<IVerifyUserPasswordResponse>(
      '/api/v1/super-admin/verify-password',
      { email, password },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (response.status !== 200) {
      throw new Error(response.data.message || 'Failed to verify password');
    }

    return response.data;
  } catch (error) {
    console.error('Error verifying user password:', error);
    throw new Error('Failed to verify user password');
  }
};
