import {
  IDuplicateTournamentRequest,
  IDuplicateTournamentResponse
} from '@/interface/duplicateTournament';
import fetcher from '@/lib/axios/axiosFetcher';
import toast from 'react-hot-toast';

export const duplicateTournament = async (
  token: string,
  id: string,
  requestBody: IDuplicateTournamentRequest
): Promise<IDuplicateTournamentResponse | any> => {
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
  } catch (error: any) {
    if (error.response && error.response.data && error.response.data.message) {
      throw new Error(error.response.data.message);
    }

    throw new Error(error.message || 'Failed to duplicate tournament');
  }
};
