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
  tournaments: Tournament[];
  ok: boolean;
}

export const getAllTournaments = async (
  token: string,
  userId: string | undefined,
  role: string | undefined,
  status?: string
): Promise<ITournamentResponse> => {
  const modifiedStatus = status === 'Accepted' ? 'approved' : status;
  try {
    const response = await fetcher.get<ITournamentResponse>(
      '/api/v1/tournaments',
      {
        headers: {
          Authorization: `Bearer ${token}`
        },
        params: { userId, role, status: modifiedStatus }
      }
    );

    if (response.status !== 200) {
      throw new Error(`Failed to fetch tournaments: ${response.statusText}`);
    }

    return response.data;
  } catch (error) {
    // Log the actual error message for debugging
    console.error('Error fetching tournaments:', error);
    throw new Error('Failed to fetch tournaments');
  }
};
