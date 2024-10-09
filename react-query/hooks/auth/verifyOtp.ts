import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { verifyOtp } from '@/react-query/api/auth/verifyOtp';

interface VerifyOtpVariables {
  token: string;
  otpCode: string;
}

interface VerifyOtpResponse {
  message: string;
  token: string;
}

export const useVerifyOtp = (
  onNext: () => void
): UseMutationResult<VerifyOtpResponse, Error, VerifyOtpVariables> => {
  return useMutation({
    mutationFn: async ({ token, otpCode }: VerifyOtpVariables) => {
      return await verifyOtp(token, otpCode);
    },
    onSuccess: (result) => {
      localStorage.setItem('reset-token', result.token);
      console.log('OTP verification successful:', result.message);
      onNext();
    },
    onError: (error: Error) => {
      console.error('Error verifying OTP:', error.message);
      alert('Failed to verify OTP, please try again.');
    }
  });
};
