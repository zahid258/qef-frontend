import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { loginUser } from '@/react-query/api/auth/login';

interface LoginVariables {
  email: string;
  password: string;
}

interface LoginResponse {
  token: string;
  success: boolean;
}

export const useLogin = (
  onSuccessCallback: () => void
): UseMutationResult<LoginResponse, Error, LoginVariables> => {
  return useMutation({
    mutationFn: (data: LoginVariables) => loginUser(data),
    onSuccess: (result) => {
      localStorage.setItem('token', result.token);
      console.log('Login successful, token:', result.token);
      onSuccessCallback();
    },
    onError: (error: Error) => {
      console.error('Error during login:', error.message);
    }
  });
};
