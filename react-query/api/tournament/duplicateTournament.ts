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
    console.error('Error duplicating tournament:', error);
    if (error?.response?.status === 409 && error?.response?.data?.message) {
      toast.error(`${error?.response?.data?.message}`);
    } else {
      toast.error('An error occurred while duplicating the tournament.');
    }
    throw new Error('Failed to duplicate tournament');
  }
};
