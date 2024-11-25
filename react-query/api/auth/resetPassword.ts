import fetcher from '@/lib/axios/axiosFetcher';

interface UpdatePasswordResponse {
  message: string;
  success: boolean;
}

export const updatePassword = async (
  email: string,
  newPassword: string,
  currentPassword:string
): Promise<UpdatePasswordResponse> => {
  const response = await fetcher.post<UpdatePasswordResponse>(
    '/api/v1/auth/reset-password',
    { email, newPassword,currentPassword }
  );

  if (response.status !== 200) {
    throw new Error(response.data?.message || 'Failed to reset password');
  }

  return response.data;
};
