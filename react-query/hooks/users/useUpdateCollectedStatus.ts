import {
  useMutation,
  UseMutationResult,
  useQueryClient
} from '@tanstack/react-query';
import { updateCollectedStatus } from '@/react-query/api/users/updateCollectedStatus';

interface UseUpdateCollectedStatusOptions {
  token: string;
}

export const useUpdateCollectedStatus = ({
  token
}: UseUpdateCollectedStatusOptions): UseMutationResult<
  any,
  Error,
  {
    userId: number | undefined;
    subRoleCategoryId: number | undefined;
    collectedStatus: boolean;
  }
> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['updateCollectedStatus'],
    mutationFn: ({ userId, subRoleCategoryId, collectedStatus }) =>
      updateCollectedStatus(
        { userId, subRoleCategoryId, collectedStatus },
        token
      ),
    onSuccess: () => {
      queryClient.refetchQueries({ queryKey: ['users'] });
    }
  });
};
