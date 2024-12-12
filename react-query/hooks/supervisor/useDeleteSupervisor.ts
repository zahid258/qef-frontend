import {
  useMutation,
  UseMutationResult,
  useQueryClient
} from '@tanstack/react-query';
import { deleteSupervisor } from '@/react-query/api/supervisor/deleteSupervisor';

interface UseDeleteSupervisorOptions {
  token: string;
}

interface DeleteSupervisorVariables {
  supervisorId: number;
  tournamentId: number;
}

export const useDeleteSupervisor = ({
  token
}: UseDeleteSupervisorOptions): UseMutationResult<
  { message: string },
  Error,
  DeleteSupervisorVariables
> => {
  const queryClient = useQueryClient();

  return useMutation<{ message: string }, Error, DeleteSupervisorVariables>({
    mutationKey: ['deleteSupervisor'],
    mutationFn: ({ supervisorId, tournamentId }: DeleteSupervisorVariables) =>
      deleteSupervisor(token, supervisorId, tournamentId),
    onSuccess: () => {
      queryClient.refetchQueries({
        queryKey: ['supervisors']
      });
    }
  });
};
