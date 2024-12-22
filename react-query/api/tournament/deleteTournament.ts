import fetcher from '@/lib/axios/axiosFetcher';

interface IDeleteTournamentResponse {
  message: string;
}

export const deleteTournament = async (
  token: string,
  tournamentId: string
): Promise<IDeleteTournamentResponse> => {
  try {
    const response = await fetcher.delete<IDeleteTournamentResponse>(
      `/api/v1/tournaments/${tournamentId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (response.status !== 200) {
      throw new Error('Failed to delete tournament');
    }

    return response.data;
  } catch (error: any) {
    if (error.response && error.response.data && error.response.data.message) {
      throw new Error(error.response.data.message);
    }

    throw new Error(error.message || 'Failed to delete tournament');
  }
};
