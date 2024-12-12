import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { disableSupervisor } from '@/react-query/api/supervisor/disableSupervisor';

interface UseDisableSupervisorOptions {
  token: string;
  supervisorId: number;
}

export const useDisableSupervisor = ({
  token,
  supervisorId
}: UseDisableSupervisorOptions): UseMutationResult<{ message: string }, Error> => {
  return useMutation({
    mutationKey: ['disableSupervisor', supervisorId],
    mutationFn: () => disableSupervisor(token, supervisorId),
  });
};
