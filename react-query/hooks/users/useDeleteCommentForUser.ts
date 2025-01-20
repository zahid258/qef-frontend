import {
  useMutation,
  UseMutationResult,
  useQueryClient
} from '@tanstack/react-query';
import { deleteCommentForUser } from '@/react-query/api/users/deleteCommentForUser';

interface UseAddCommentForUserOptions {
  token: string;
}

export const useDeleteCommentForUser = ({
  token
}: UseAddCommentForUserOptions): UseMutationResult<
  any,
  Error,
  { userId: number | undefined; subRoleCategoryId: number | undefined }
> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['deleteCommentForUser'],
    mutationFn: ({ userId, subRoleCategoryId }) =>
      deleteCommentForUser({ userId, subRoleCategoryId }, token),
    onSuccess: () => {
      queryClient.refetchQueries({ queryKey: ['users'] });
    }
  });
};
