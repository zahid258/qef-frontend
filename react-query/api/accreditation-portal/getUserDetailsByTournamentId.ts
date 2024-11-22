import fetcher from '@/lib/axios/axiosFetcher';

interface Tournament {
  tournament_id: number;
  official_full_name: string;
  short_name: string;
  start_date: string;
  end_date: string;
  location: string;
  status: 'active' | 'disabled';
  created_at: string;
  updated_at: string;
}

interface ITournamentResponse {
  tournament: Tournament;
  ok: boolean;
}

export const getUserDetailsByTournamentId = async (
  token: any,
  userId: string | null,
  tournamentId: number | null
): Promise<any> => {
  try {
    const response = await fetcher.get<any>(
      `/api/v1/users/${userId}/tournament/${tournamentId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (response.status !== 200) {
      throw new Error(`Failed to fetch User: ${response.statusText}`);
    }

    return response.data;
  } catch (error) {
    // Log the actual error message for debugging
    console.error(`Error fetching User with ID ${userId}:`, error);
    throw new Error('Failed to fetch User');
  }
};
