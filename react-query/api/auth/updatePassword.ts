import fetcher from '@/lib/axios/axiosFetcher';

interface ResetPasswordResponse {
  message: string;
  success: boolean;
}

export const resetPassword = async (
  token: string,
  newPassword: string,
  confirmNewPassword: string
): Promise<ResetPasswordResponse> => {
  const response = await fetcher.post<ResetPasswordResponse>(
    '/api/v1/auth/forgot-password/reset-password',
    { token, newPassword, confirmNewPassword }
  );

  if (response.status !== 200) {
    throw new Error(response.data?.message || 'Failed to reset password');
  }

  return response.data;
};
