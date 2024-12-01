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
      onNext();
    },
  });
};
