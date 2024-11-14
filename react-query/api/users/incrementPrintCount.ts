import fetcher from '@/lib/axios/axiosFetcher';

export const incrementPrintCount = async (
  token: string,
  userId: number,
  subRoleCategoryId: number
): Promise<{ message: string; printCount: number }> => {
  try {
    const response = await fetcher.post(
      '/api/v1/users/increment-print-count',
      { userId, subRoleCategoryId },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (response.status !== 200) {
      throw new Error('Failed to increment print count.');
    }

    return {
      message: response.data.message,
      printCount: response.data.printCount
    };
  } catch (error) {
    console.error('Error incrementing print count:', error);
    throw new Error('Failed to increment print count.');
  }
};
