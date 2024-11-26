import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { updatePassword } from '@/react-query/api/auth/resetPassword';

interface UpdatePasswordVariables {
  email: string;
  newPassword: string;
  currentPassword:string;
}

interface UpdatePasswordResponse {
  message: string;
}

export const useUpdatePassword = (): UseMutationResult<
  UpdatePasswordResponse,
  Error,
  UpdatePasswordVariables
> => {
  return useMutation({
    mutationFn: async ({ email, newPassword,currentPassword }: UpdatePasswordVariables) => {
      return await updatePassword(email, newPassword,currentPassword);
    }
  });
};
