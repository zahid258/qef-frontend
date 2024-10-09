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
    onSuccess: (result) => {
      localStorage.setItem('reset-token', result.token);
      console.log('Password recovery email sent:', result.message);
      onNext();
    },
    onError: (error: Error) => {
      console.error('Error in fetching:', error.message);
    }
  });
};
