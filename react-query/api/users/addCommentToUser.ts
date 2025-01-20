import fetcher from '@/lib/axios/axiosFetcher';

interface IAddCommentRequest {
  userId: number | undefined;
  subRoleCategoryId: number | undefined;
  comment: string;
}

export const addCommentToUser = async (
  { userId, subRoleCategoryId, comment }: IAddCommentRequest,
  token: string
) => {
  try {
    const response = await fetcher.post(
      '/api/v1/users/add-comment',
      { userId, subRoleCategoryId, comment },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (response.status !== 200) {
      throw new Error('Failed to add comment to user');
    }

    return response.data;
  } catch (error: any) {
    console.error('Error adding comment to user:', error);
    if (error.response && error.response.data && error.response.data.message) {
      throw new Error(error.response.data.message);
    }
    throw new Error(error.message || 'Failed to add comment');
  }
};
