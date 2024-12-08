import fetcher from '@/lib/axios/axiosFetcher';

interface ForgotPasswordResponse {
  message: string;
  success?: boolean; 
  token?: string; 
}

export const forgotPassword = async (
  email: string
): Promise<ForgotPasswordResponse> => {
  try {
    const response = await fetcher.post<ForgotPasswordResponse>(
      '/api/v1/auth/forgot-password/request-email-otp',
      { email }
    );

    if (response.status !== 200) {
      throw new Error(
        response.data.message || 'Failed to send password recovery email'
      );
    }

    return response.data;
  } catch (error: any) {
    throw new Error(
      error.response?.data?.message ||
        error.message ||
        'An unexpected error occurred'
    );
  }
};
