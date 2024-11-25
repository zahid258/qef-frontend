import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { forgotPassword } from '@/react-query/api/auth/forgotPassword';

interface ForgotPasswordVariables {
  email: string;
}

interface ForgotPasswordResponse {
  message: string;
  token: string;
}

export const useForgotPassword = (
  onNext: () => void
): UseMutationResult<
  ForgotPasswordResponse,
  Error,
  ForgotPasswordVariables
> => {
  return useMutation({
    mutationFn: ({ email }: ForgotPasswordVariables) => forgotPassword(email),
    onSuccess: (result: any) => {
      if (result?.data.token) {
        localStorage.setItem('reset-token', result.data.token);
      }
      console.log('Password recovery email sent:', result.message);
      onNext();
    }
  });
};
