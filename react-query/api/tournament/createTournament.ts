import fetcher from '@/lib/axios/axiosFetcher';
import {
  ICreateTournamentRequest,
  ICreateTournamentResponse
} from '@/interface/createTournament';
import toast from 'react-hot-toast';

export const createTournament = async (
  token: string,
  requestBody: ICreateTournamentRequest
): Promise<ICreateTournamentResponse | any> => {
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
  } catch (error: any) {
    if (error.response && error.response.data && error.response.data.message) {
      throw new Error(error.response.data.message);
    }

    throw new Error(error.message || 'Failed to create tournament');
  }
};
