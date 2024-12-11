import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { enableSupervisor } from '@/react-query/api/supervisor/enableSupervisor';

interface UseEnableSupervisorOptions {
  token: string;
  supervisorId: number;
}

export const useEnableSupervisor = ({
  token,
  supervisorId
}: UseEnableSupervisorOptions): UseMutationResult<{ message: string }, Error> => {
  return useMutation({
    mutationKey: ['enableSupervisor', supervisorId],
    mutationFn: () => enableSupervisor(token, supervisorId),
  });
};
