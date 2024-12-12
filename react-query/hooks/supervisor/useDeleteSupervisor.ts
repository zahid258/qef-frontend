import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { deleteSupervisor } from '@/react-query/api/supervisor/deleteSupervisor';

interface UseDeleteSupervisorOptions {
  token: string;
  supervisorId: number;
}

export const useDeleteSupervisor = ({
  token,
  supervisorId
}: UseDeleteSupervisorOptions): UseMutationResult<{ message: string }, Error> => {
  return useMutation({
    mutationKey: ['deleteSupervisor', supervisorId],
    mutationFn: () => deleteSupervisor(token, supervisorId),
  });
};
