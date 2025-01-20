import {
  useMutation,
  UseMutationResult,
  useQueryClient
} from '@tanstack/react-query';
import { editCommentForUser } from '@/react-query/api/users/editCommentForUser';

interface UseAddCommentForUserOptions {
  token: string;
}

export const useEditCommentForUser = ({
  token
}: UseAddCommentForUserOptions): UseMutationResult<
  any,
  Error,
  { userId: number | undefined; subRoleCategoryId: number | undefined; comment: string }
> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['editCommentForUser'],
    mutationFn: ({ userId, subRoleCategoryId, comment }) =>
      editCommentForUser({ userId, subRoleCategoryId, comment }, token),
    onSuccess: () => {
      queryClient.refetchQueries({ queryKey: ['users'] });
    }
  });
};
