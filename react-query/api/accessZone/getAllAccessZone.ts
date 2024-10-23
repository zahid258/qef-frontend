import fetcher from '@/lib/axios/axiosFetcher';
import { IAccessZoneResponse } from '@/interface/access-zone/getAllAccessZone';

export const getAllAccessZones = async (
  token: string,
  tournamentId: string,
  page: number = 1,
  limit: number = 10,
  name?: string
): Promise<IAccessZoneResponse> => {
  try {
    const requestPayload = {
      tournamentId,
      page,
      limit,
      name
    };

    const response = await fetcher.post<IAccessZoneResponse>(
      '/api/v1/access-zone',
      requestPayload,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (response.status !== 200) {
      throw new Error('Failed to fetch access zones');
    }

    return response.data;
  } catch (error) {
    console.error('Error fetching access zones:', error);
    throw new Error('Failed to fetch access zones');
  }
};
