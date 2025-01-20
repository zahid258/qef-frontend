import fetcher from '@/lib/axios/axiosFetcher';

interface IEditCommentRequest {
  userId: number | undefined;
  subRoleCategoryId: number | undefined;
  comment: string;
}

export const editCommentForUser = async (
  { userId, subRoleCategoryId, comment }: IEditCommentRequest,
  token: string
) => {
  try {
    const response = await fetcher.post(
      '/api/v1/users/edit-comment',
      { userId, subRoleCategoryId, comment },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (response.status !== 200) {
      throw new Error('Failed to edit comment for user');
    }

    return response.data;
  } catch (error: any) {
    console.error('Error editing comment for user:', error);
    if (error.response && error.response.data && error.response.data.message) {
      throw new Error(error.response.data.message);
    }
    throw new Error(error.message || 'Failed to edit comment');
  }
};
