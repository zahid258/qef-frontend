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
  { userId: number; status: 'approved' | 'pending' }
> => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ['enableDisableAdmin'],
    mutationFn: ({ userId, status }) =>
      enableDisableAdminUser({ userId, status }, token),
    onSuccess: () => {
      queryClient.refetchQueries({ queryKey: ['adminUsers'] });
      queryClient.refetchQueries({ queryKey: ['users'] });
    }
  });
};
