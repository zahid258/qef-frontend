import {
  useMutation,
  UseMutationResult,
  useQueryClient
} from '@tanstack/react-query';
import { enableSupervisor } from '@/react-query/api/supervisor/enableSupervisor';

interface UseEnableSupervisorOptions {
  token: string;
}

export const useEnableSupervisor = ({
  token
}: UseEnableSupervisorOptions): UseMutationResult<
  { message: string },
  Error,
  number
> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['enableSupervisor'],
    mutationFn: (supervisorId: number) => enableSupervisor(token, supervisorId),
    onSuccess: () => {
      queryClient.refetchQueries({
        queryKey: ['supervisors']
      });
    }
  });
};
