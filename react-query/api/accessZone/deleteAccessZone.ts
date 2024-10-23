import fetcher from '@/lib/axios/axiosFetcher';

interface DeleteAccessZoneResponse {
  statusCode: number;
  message: string;
}

export const deleteAccessZone = async (
  token: string,
  zoneId: string
): Promise<string> => {
  try {
    const response = await fetcher.delete<DeleteAccessZoneResponse>(
      `/api/v1/access-zone/delete/${zoneId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (response.status !== 200) {
      throw new Error('Failed to delete access zone');
    }

    return response.data.message;
  } catch (error) {
    console.error('Error deleting access zone:', error);
    throw new Error('Failed to delete access zone');
  }
};
