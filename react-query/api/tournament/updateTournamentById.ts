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
    debugger
    if (response.status !== 201 && response?.status !== 200) {
      throw new Error('Failed to update tournament');
    }

    return response.data;
  } catch (error: any) {
    debugger
    console.error('Error creating tournament:', error);
    if (error?.response?.status === 409 && error?.response?.data?.message) {
      toast.error(`${error?.response?.data?.message}`);
    } else {
      toast.error('An error occurred while updating tournament status.');
    }
    throw new Error('Failed to create tournament');
  }
};
