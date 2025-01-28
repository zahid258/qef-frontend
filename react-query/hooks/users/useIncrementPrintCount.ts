import {
  useMutation,
  UseMutationResult,
  useQueryClient
} from '@tanstack/react-query';
import { incrementPrintCountBatch } from '@/react-query/api/users/incrementPrintCount';

interface UseIncrementPrintCountOptions {
  token: string;
}

export const useIncrementPrintCount = ({
  token
}: UseIncrementPrintCountOptions): UseMutationResult<
  { message: string; printCounts: number[] },  // Array of print counts for multiple users
  Error,
  { users: { userId: number; subRoleCategoryId: number }[] }
> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ users }) => incrementPrintCountBatch(token, users),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
      queryClient.invalidateQueries({ queryKey: ['user'] });
    },
    onError: (error) => {
      console.error('Incrementing print count failed:', error);
    }
  });
};
