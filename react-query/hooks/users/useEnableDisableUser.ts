import {
  useMutation,
  UseMutationResult,
  useQueryClient
} from '@tanstack/react-query';
import { enableDisableUser } from '@/react-query/api/users/enbleDisableUser';

interface UseEnableDisableAdminUserOptions {
  token: string;
}

export const useEnableDisableUser = ({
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
    tournamentId: number | undefined;
  }
> => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ['enableDisableUser'],
    mutationFn: ({
      userId,
      status,
      rejectedReason,
      role,
      subRoleCategoryId,
      tournamentId
    }) =>
      enableDisableUser(
        {
          userId,
          status,
          rejectedReason,
          role,
          subRoleCategoryId,
          tournamentId
        },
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
