import fetcher from '@/lib/axios/axiosFetcher';
import {
  ICreateTournamentResponse,
  IUpdateTournamentRequest
} from '@/interface/createTournament';
import toast from 'react-hot-toast';

export const updateTournamentById = async (
  token: string,
  requestBody: IUpdateTournamentRequest
): Promise<ICreateTournamentResponse | any> => {
  try {
    // Set up headers with the Authorization token
    const response = await fetcher.put<ICreateTournamentResponse>(
      `/api/v1/tournaments/${requestBody?.tournament_id}`,
      requestBody,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    // Check for non-200 responses
    if (response.status !== 201 && response?.status !== 200) {
      throw new Error('Failed to update tournament');
    }

    return response.data;
  } catch (error: any) {
    if (error.response && error.response.data && error.response.data.message) {
      throw new Error(error.response.data.message);
    }

    throw new Error(error.message || 'Failed to update tournament');
  }
};
