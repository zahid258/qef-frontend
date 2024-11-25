import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { verifyUserPassword } from '@/react-query/api/adminUser/verifyPassword';

interface IVerifyUserPasswordInput {
  token: string;
  email: string;
  password: string;
}

interface IVerifyUserPasswordResponse {
  ok: boolean;
  message: string;
}

export const useVerifyUserPassword = (): UseMutationResult<
  IVerifyUserPasswordResponse,
  Error,
  IVerifyUserPasswordInput
> => {
  return useMutation({
    mutationFn: ({ token, email, password }: IVerifyUserPasswordInput) =>
      verifyUserPassword(token, email, password)
  });
};
