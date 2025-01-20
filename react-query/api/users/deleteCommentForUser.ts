import fetcher from '@/lib/axios/axiosFetcher';

interface IDeleteCommentRequest {
  userId: number | undefined;
  subRoleCategoryId: number | undefined;
}

export const deleteCommentForUser = async (
  { userId, subRoleCategoryId }: IDeleteCommentRequest,
  token: string
) => {
  try {
    const response = await fetcher.post(
      '/api/v1/users/delete-comment',
      { userId, subRoleCategoryId },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (response.status !== 200) {
      throw new Error('Failed to delete comment for user');
    }

    return response.data;
  } catch (error: any) {
    console.error('Error deleting comment for user:', error);
    if (error.response && error.response.data && error.response.data.message) {
      throw new Error(error.response.data.message);
    }
    throw new Error(error.message || 'Failed to delete comment');
  }
};
