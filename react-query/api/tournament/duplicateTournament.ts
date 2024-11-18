import {
  IDuplicateTournamentRequest,
  IDuplicateTournamentResponse
} from '@/interface/duplicateTournament';
import fetcher from '@/lib/axios/axiosFetcher';

export const duplicateTournament = async (
  token: string,
  id: string,
  requestBody: IDuplicateTournamentRequest
): Promise<IDuplicateTournamentResponse> => {
  try {
    // Set up headers with the Authorization token
    const response = await fetcher.post<IDuplicateTournamentResponse>(
      `/api/v1/tournaments/${id}/duplicate`,
      requestBody,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    // Check for non-201 responses
    if (response.status !== 201) {
      throw new Error('Failed to duplicate tournament');
    }

    return response.data;
  } catch (error) {
    console.error('Error duplicating tournament:', error);
    throw new Error('Failed to duplicate tournament');
  }
};
