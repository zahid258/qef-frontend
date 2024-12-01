import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { resetPassword } from '@/react-query/api/auth/updatePassword';

interface ResetPasswordVariables {
  token: string;
  newPassword: string;
  confirmPassword: string;
}

interface ResetPasswordResponse {
  message: string;
}

export const useResetPassword = (
  onNext: () => void
): UseMutationResult<ResetPasswordResponse, Error, ResetPasswordVariables> => {
  return useMutation({
    mutationFn: async ({
      token,
      newPassword,
      confirmPassword
    }: ResetPasswordVariables) => {
      return await resetPassword(token, newPassword, confirmPassword);
    },
    onSuccess: () => {
      onNext();
    },
  });
};
