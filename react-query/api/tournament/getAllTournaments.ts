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
  totalItems: number;
  totalPages: number;
  currentPage: number;
  ok: boolean;
}

export const getAllTournaments = async ({
  token,
  userId,
  role,
  status,
  page = 1,
  limit = 10,
  searchText,
  activeTab,
  tournamentStatus
}: {
  token: string;
  userId?: string;
  role?: string;
  status?: string;
  page?: number;
  limit?: number;
  searchText?: string;
  activeTab?: string;
  tournamentStatus?: string;
}): Promise<ITournamentResponse> => {
  const modifiedStatus = status === 'Accepted' ? 'approved' : status;
  try {
    const response = await fetcher.get<ITournamentResponse>(
      '/api/v1/tournaments',
      {
        headers: {
          Authorization: `Bearer ${token}`
        },
        params: {
          userId,
          role,
          status: modifiedStatus,
          page,
          limit,
          search: searchText,
          activeTab,
          tournamentStatus
        }
      }
    );

    if (response.status !== 200) {
      throw new Error(`Failed to fetch tournaments: ${response.statusText}`);
    }

    return response.data;
  } catch (error) {
    throw new Error('Failed to fetch tournaments');
  }
};
