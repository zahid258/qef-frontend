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

export const getTournamentById = async (
  id: number,
  token: string
): Promise<ITournamentResponse> => {
  try {
    const response = await fetcher.get<ITournamentResponse>(
      `/api/v1/tournaments/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (response.status !== 200) {
      throw new Error(`Failed to fetch tournament: ${response.statusText}`);
    }

    return response.data;
  } catch (error) {
    // Log the actual error message for debugging
    console.error(`Error fetching tournament with ID ${id}:`, error);
    throw new Error('Failed to fetch tournament');
  }
};
