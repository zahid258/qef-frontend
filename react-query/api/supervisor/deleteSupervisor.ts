import fetcher from '@/lib/axios/axiosFetcher';

export const deleteSupervisor = async (
  token: string,
  supervisorId: number,
  tournamentId: number 
): Promise<{ message: string }> => {
  try {
    const response = await fetcher.delete<{ message: string }>(
      `/api/v1/supervisor/${supervisorId}/${tournamentId}`, 
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (response.status !== 200) {
      throw new Error('Failed to delete supervisor');
    }

    return response.data;
  } catch (error: any) {
    console.error('Error deleting supervisor:', error);

    if (error.response && error.response.data && error.response.data.message) {
      throw new Error(error.response.data.message);
    }

    throw new Error(error.message || 'Failed to delete supervisor');
  }
};
