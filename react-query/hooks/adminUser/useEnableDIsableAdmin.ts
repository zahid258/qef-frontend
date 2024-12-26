import {
  useMutation,
  UseMutationResult,
  useQueryClient
} from '@tanstack/react-query';
import { enableDisableAdminUser } from '@/react-query/api/adminUser/enableDisableAdmin';

interface UseEnableDisableAdminUserOptions {
  token: string;
}

export const useEnableDisableAdminUser = ({
  token
}: UseEnableDisableAdminUserOptions): UseMutationResult<
  any,
  Error,
  {
    userId: number;
    status: 'rejected' | 'approved' | 'pending' | 'disabled';
    rejectedReason?: string;
    role?: string;
    subRoleCategoryId?: number;
  }
> => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ['enableDisableAdmin'],
    mutationFn: ({ userId, status, rejectedReason, role, subRoleCategoryId }) =>
      enableDisableAdminUser(
        { userId, status, rejectedReason, role, subRoleCategoryId },
        token
      ),
    onSuccess: () => {
      queryClient.refetchQueries({ queryKey: ['adminUsers'] });
      queryClient.refetchQueries({ queryKey: ['users'] });
      queryClient.refetchQueries({ queryKey: ['superAdminUsers'] });
      queryClient.refetchQueries({ queryKey: ['AllUserRole'] });
    }
  });
};
