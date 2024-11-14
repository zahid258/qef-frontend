import {
  useMutation,
  UseMutationResult,
  useQueryClient
} from '@tanstack/react-query';
import { incrementPrintCount } from '@/react-query/api/users/incrementPrintCount';

interface UseIncrementPrintCountOptions {
  token: string;
}

export const useIncrementPrintCount = ({
  token
}: UseIncrementPrintCountOptions): UseMutationResult<
  { message: string; printCount: number },
  Error,
  { userId: number; subRoleCategoryId: number }
> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ userId, subRoleCategoryId }) =>
      incrementPrintCount(token, userId, subRoleCategoryId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
      queryClient.invalidateQueries({ queryKey: ['user'] });
    },
    onError: (error) => {
      console.error('Incrementing print count failed:', error);
    }
  });
};
