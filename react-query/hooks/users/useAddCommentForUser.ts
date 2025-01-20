import {
  useMutation,
  UseMutationResult,
  useQueryClient
} from '@tanstack/react-query';
import { addCommentToUser } from '@/react-query/api/users/addCommentToUser';

interface UseAddCommentForUserOptions {
  token: string;
}

export const useAddCommentForUser = ({
  token
}: UseAddCommentForUserOptions): UseMutationResult<
  any,
  Error,
  { userId: number | undefined; subRoleCategoryId: number | undefined; comment: string }
> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['addCommentForUser'],
    mutationFn: ({ userId, subRoleCategoryId, comment }) =>
      addCommentToUser({ userId, subRoleCategoryId, comment }, token),
    onSuccess: () => {
      queryClient.refetchQueries({ queryKey: ['users'] });
    }
  });
};
