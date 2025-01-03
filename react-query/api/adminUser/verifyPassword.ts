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
  } catch (error: any) {
    // Check if the error is from the backend and contains a message
    if (error.response && error.response.data && error.response.data.message) {
      throw new Error(error.response.data.message);
    }

    // If no message from the backend, throw a general error
    throw new Error(error.message || 'Failed to verify user password');
  }
};
