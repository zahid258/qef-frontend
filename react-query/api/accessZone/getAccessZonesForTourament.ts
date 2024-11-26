import fetcher from '@/lib/axios/axiosFetcher';
import { IAccessZoneResponse } from '@/interface/access-zone/accessZoneForTournament';

export const getAccessZonesByTournament = async (
  tournamentId: string,
  token: string,
  status?: string
): Promise<IAccessZoneResponse> => {
  try {
    const response = await fetcher.get<IAccessZoneResponse>(
      `/api/v1/access-zone/tournament/${tournamentId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        },
        params: { status }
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
