import fetcher from '@/lib/axios/axiosFetcher';

export const incrementPrintCountBatch = async (
  token: string,
  users: { userId: number; subRoleCategoryId: number }[]
): Promise<{ message: string; printCounts: number[] }> => {
  try {
    const response = await fetcher.post(
      '/api/v1/users/increment-print-count',
      { users },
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
      printCounts: response.data.printCounts  // An array of updated print counts for each user
    };
  } catch (error) {
    console.error('Error incrementing print count:', error);
    throw new Error('Failed to increment print count.');
  }
};
