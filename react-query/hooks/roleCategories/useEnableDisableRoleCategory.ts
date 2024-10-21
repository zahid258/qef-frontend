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

export const useUpdateRoleCategoryStatus = ({
  token,
  roleCategoryId,
  status
}: UseUpdateRoleCategoryStatusOptions): UseMutationResult<
  { roleCategoryId: string; status: boolean },
  Error
> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['updateRoleCategoryStatus', roleCategoryId, status],
    mutationFn: () => updateRoleCategoryStatus(token, roleCategoryId, status),
    onSuccess: (data) => {
      queryClient.refetchQueries({
        queryKey: ['roleCategories']
      });
    }
  });
};
