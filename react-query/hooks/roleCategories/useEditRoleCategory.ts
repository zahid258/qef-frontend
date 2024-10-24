import {
  useMutation,
  UseMutationResult,
  useQueryClient
} from '@tanstack/react-query';
import { editRoleCategory } from '@/react-query/api/roleCategories/editRoleCategory';
import { IRoleCategory } from '@/interface/role-categories/getRoleCategories';

interface UseEditRoleCategoryOptions {
  token: string;
  roleCategoryId: string;
  engName: string;
  arbName: string;
  adminIds: string[];
}

export const useEditRoleCategory = (): UseMutationResult<
  IRoleCategory,
  Error,
  UseEditRoleCategoryOptions
> => {
  const queryClient = useQueryClient();

  return useMutation<IRoleCategory, Error, UseEditRoleCategoryOptions>({
    mutationKey: ['editRoleCategory'],
    mutationFn: ({
      token,
      roleCategoryId,
      engName,
      arbName,
      adminIds
    }: UseEditRoleCategoryOptions) =>
      editRoleCategory({
        token,
        roleCategoryId,
        engName,
        arbName,
        adminIds
      }),
    onSuccess: () => {
      queryClient.refetchQueries({
        queryKey: ['roleCategories']
      });
    }
  });
};
