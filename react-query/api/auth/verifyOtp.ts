import fetcher from '@/lib/axios/axiosFetcher';

interface VerifyOtpResponse {
  message: string;
  success: boolean;
  token: string;
}

export const verifyOtp = async (
  token: string,
  otp: string
): Promise<VerifyOtpResponse> => {
  const response = await fetcher.post<VerifyOtpResponse>(
    '/api/v1/auth/forgot-password/verify-email-otp',
    { token, otp }
  );

  if (response.status !== 200) {
    throw new Error('Failed to verify OTP');
  }

  return response.data;
};
