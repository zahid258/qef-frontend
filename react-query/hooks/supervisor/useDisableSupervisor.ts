import { useMutation, UseMutationResult, useQueryClient } from '@tanstack/react-query';
import { disableSupervisor } from '@/react-query/api/supervisor/disableSupervisor';

interface UseDisableSupervisorOptions {
  token: string;
}

export const useDisableSupervisor = ({
  token,
}: UseDisableSupervisorOptions): UseMutationResult<{ message: string }, Error, number> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['disableSupervisor'],
    mutationFn: (supervisorId: number) => disableSupervisor(token, supervisorId),
    onSuccess: () => {
      queryClient.refetchQueries({
        queryKey: ['supervisors']
      });
    }
  });
};
