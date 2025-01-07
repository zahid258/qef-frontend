import {
  useMutation,
  UseMutationResult,
  useQueryClient
} from '@tanstack/react-query';
import { unassignUsers } from '@/react-query/api/users/unassignUsers';

interface UseUnassignUsersOptions {
  token: string;
}

export const useUnassignUsers = ({
  token
}: UseUnassignUsersOptions): UseMutationResult<
  { message: string; error?: string; ok: boolean },
  Error,
  { tournamentId: number; userIds: number[] }
> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['unassignUserFromTournament'],
    mutationFn: ({ tournamentId, userIds }) =>
      unassignUsers(token, tournamentId, userIds),
    onSuccess: () => {
      queryClient.refetchQueries({ queryKey: ['users'] });
      queryClient.refetchQueries({ queryKey: ['AllUserRole'] });
    }
  });
};
