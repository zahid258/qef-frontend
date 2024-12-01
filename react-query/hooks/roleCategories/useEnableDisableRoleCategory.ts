import {
  useMutation,
  UseMutationResult,
  useQueryClient
} from '@tanstack/react-query';
import { updateRoleCategoryStatus } from '@/react-query/api/roleCategories/enableDisableRoleCategory';

interface UseUpdateRoleCategoryStatusOptions {
  token: string;
  roleCategoryId: string;
  status: boolean;
  adminId?: string;
}

export const useUpdateRoleCategoryStatus = (): UseMutationResult<
  { roleCategoryId: string; status: boolean; adminId?: string },
  Error,
  UseUpdateRoleCategoryStatusOptions
> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['updateRoleCategoryStatus'],
    mutationFn: ({
      token,
      roleCategoryId,
      status,
      adminId
    }: UseUpdateRoleCategoryStatusOptions) =>
      updateRoleCategoryStatus(token, roleCategoryId, status, adminId),
    onSuccess: (data) => {
      queryClient.refetchQueries({
        queryKey: ['roleCategories']
      });
    }
  });
};
