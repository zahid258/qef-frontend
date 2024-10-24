import {
  useMutation,
  UseMutationResult,
  useQueryClient
} from '@tanstack/react-query';
import { deleteRoleCategory } from '@/react-query/api/roleCategories/deleteRoleCategory';

interface UseDeleteRoleCategoryOptions {
  token: string;
  roleCategoryId: string;
}

interface DeleteRoleCategoryResponse {
  message: string;
}

export const useDeleteRoleCategory = (): UseMutationResult<
  DeleteRoleCategoryResponse,
  Error,
  UseDeleteRoleCategoryOptions
> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['deleteRoleCategory'],
    mutationFn: async ({
      token,
      roleCategoryId
    }: UseDeleteRoleCategoryOptions) => {
      return deleteRoleCategory(token, roleCategoryId);
    },
    onSuccess: () => {
      queryClient.refetchQueries({
        queryKey: ['roleCategories']
      });
    }
  });
};
