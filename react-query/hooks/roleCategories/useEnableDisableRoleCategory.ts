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
}

export const useUpdateRoleCategoryStatus = (): UseMutationResult<
  { roleCategoryId: string; status: boolean },
  Error,
  UseUpdateRoleCategoryStatusOptions
> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['updateRoleCategoryStatus'],
    mutationFn: ({
      token,
      roleCategoryId,
      status
    }: UseUpdateRoleCategoryStatusOptions) =>
      updateRoleCategoryStatus(token, roleCategoryId, status),
    onSuccess: (data) => {
      queryClient.refetchQueries({
        queryKey: ['roleCategories']
      });
    }
  });
};
