import {
  useMutation,
  UseMutationResult,
  useQueryClient
} from '@tanstack/react-query';
import { editSubRoleCategory } from '@/react-query/api/roleCategories/editSubRoleCategories';
import { ISubRoleCategory } from '@/interface/role-categories/getRoleCategories';

interface UseEditSubRoleCategoryOptions {
  token: string;
  subRoleCategoryId: string;
  roleCategoryId: string;
  engName: string;
  arbName: string;
  maxUsers: number;
  supervisor: {
    firstName: string;
    lastName: string;
    email: string;
  };
  accessZones: string[];
}

export const useEditSubRoleCategory = (): UseMutationResult<
  ISubRoleCategory,
  Error,
  UseEditSubRoleCategoryOptions
> => {
  const queryClient = useQueryClient();

  return useMutation<ISubRoleCategory, Error, UseEditSubRoleCategoryOptions>({
    mutationKey: ['editSubRoleCategory'],
    mutationFn: ({
      token,
      subRoleCategoryId,
      roleCategoryId,
      engName,
      arbName,
      maxUsers,
      supervisor,
      accessZones
    }: UseEditSubRoleCategoryOptions) =>
      editSubRoleCategory({
        token,
        subRoleCategoryId,
        roleCategoryId,
        engName,
        arbName,
        maxUsers,
        supervisor,
        accessZones
      }),
    onSuccess: () => {
      queryClient.refetchQueries({
        queryKey: ['subRoleCategories']
      });
    },
    onError: (error) => {
      console.error('Error editing sub-role category:', error);
    }
  });
};
