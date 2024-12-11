import fetcher from '@/lib/axios/axiosFetcher';

export interface ISupervisorResponse {
  total: number;
  page: number;
  limit: number;
  data: {
    user_id: number;
    email: string;
    first_name: string;
    last_name: string;
    status: string;
    created_at: string;
  }[];
}

export const getSupervisors = async (
  token: string,
  tournamentId: string,
  page: number = 1,
  limit: number = 10,
  search: string = ''
): Promise<ISupervisorResponse> => {
  try {
    const response = await fetcher.get<ISupervisorResponse>(
      '/api/v1/supervisors',
      {
        headers: {
          Authorization: `Bearer ${token}`
        },
        params: {
          tournamentId,
          page,
          limit,
          search
        }
      }
    );

    if (response.status !== 200) {
      throw new Error('Failed to fetch supervisors');
    }

    return response.data;
  } catch (error: any) {
    console.error('Error fetching supervisors:', error);

    // Check if the error is from the backend and contains a message
    if (error.response && error.response.data && error.response.data.message) {
      throw new Error(error.response.data.message); 
    }

    // If no message from the backend, throw a general error
    throw new Error(error.message || 'Failed to fetch supervisors');
  }
};
