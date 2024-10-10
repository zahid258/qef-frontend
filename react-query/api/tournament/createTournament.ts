import fetcher from '@/lib/axios/axiosFetcher';
import {
  ICreateTournamentRequest,
  ICreateTournamentResponse
} from '@/interface/createTournament';

export const createTournament = async (
  token: string,
  requestBody: ICreateTournamentRequest
): Promise<ICreateTournamentResponse> => {
  try {
    // Set up headers with the Authorization token
    const response = await fetcher.post<ICreateTournamentResponse>(
      '/api/v1/tournaments',
      requestBody,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    // Check for non-200 responses
    if (response.status !== 201) {
      throw new Error('Failed to create tournament');
    }

    return response.data;
  } catch (error) {
    console.error('Error creating tournament:', error);
    throw new Error('Failed to create tournament');
  }
};
