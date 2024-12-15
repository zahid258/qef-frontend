import {
  useMutation,
  UseMutationResult,
  useQueryClient
} from '@tanstack/react-query';
import { deleteAdminUser } from '@/react-query/api/admin/deleteAdmin';

interface DeleteAdminUserOptions {
  token: string;
  userId: number | null;
}

export const useDeleteAdminUser = (): UseMutationResult<
  string,
  Error,
  DeleteAdminUserOptions
> => {
  const queryClient = useQueryClient();

  return useMutation<string, Error, DeleteAdminUserOptions>({
    mutationKey: ['deleteAdminUser'],
    mutationFn: async ({ token, userId }: DeleteAdminUserOptions) =>
      deleteAdminUser(token, userId),
    onSuccess: (message) => {
      queryClient.refetchQueries({ queryKey: ['superAdminUsers'] });
      queryClient.refetchQueries({ queryKey: ['adminUsers'] });
      queryClient.refetchQueries({ queryKey: ['users'] });
      queryClient.refetchQueries({ queryKey: ['AllUserRole'] });
    }
  });
};
