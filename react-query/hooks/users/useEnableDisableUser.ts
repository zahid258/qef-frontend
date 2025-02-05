import {
  useMutation,
  UseMutationResult,
  useQueryClient
} from '@tanstack/react-query';
import { enableDisableUsers } from '@/react-query/api/users/enbleDisableUser';

interface UseEnableDisableAdminUsersOptions {
  token: string;
}

export const useEnableDisableUsers = ({
  token
}: UseEnableDisableAdminUsersOptions): UseMutationResult<
  any,
  Error,
  {
    userIds: number[]; // Array of user IDs instead of a single user ID
    status: 'rejected' | 'approved' | 'pending' | 'disabled' | 'enabled';
    rejectedReason?: string;
    role?: string;
    tournamentId: number | undefined;
  }
> => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ['enableDisableUsers'], // Update the mutation key
    mutationFn: ({ userIds, status, rejectedReason, role, tournamentId }) =>
      enableDisableUsers(
        {
          userIds,
          status,
          rejectedReason,
          role,
          tournamentId
        },
        token
      ),
    onSuccess: () => {
      queryClient.refetchQueries({ queryKey: ['users'] });
      queryClient.refetchQueries({ queryKey: ['AllUserRole'] });
    }
  });
};
