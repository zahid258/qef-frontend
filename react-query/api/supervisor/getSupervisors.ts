import fetcher from '@/lib/axios/axiosFetcher';

export interface ISupervisorResponse {
  total: number;
  page: number;
  limit: number;
  data: ISupervisor[];
}

export interface ISupervisor {
  user_id: number;
  email: string;
  name: string;
  status: string;
  created_at: string;
  role_categories: IRoleCategory[];
}

export interface IRoleCategory {
  role_category_id: number;
  name: string;
  sub_role_categories: ISubRoleCategory[];
}

export interface ISubRoleCategory {
  sub_role_category_id: number;
  name: string;
  max_users: number;
}


export const getSupervisors = async (
  token: string,
  tournamentId: string,
  page: number = 1,
  limit?: number,
  search: string = ''
): Promise<ISupervisorResponse> => {
  try {
    const response = await fetcher.get<ISupervisorResponse>(
      '/api/v1/supervisor',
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
