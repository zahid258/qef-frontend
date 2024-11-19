import fetcher from '@/lib/axios/axiosFetcher';

interface IGetUserRegistrationReportRequest {
  format: 'pdf' | 'csv' | 'excel';
  tournamentId: number;
  type: number;
}

export const getRoleCategoryReport = async (
  { format, tournamentId, type }: IGetUserRegistrationReportRequest,
  token: string
) => {
  try {
    const response = await fetcher.get(
      `/api/v1/reports/role-category-user-number-report/${type}`,
      {
        params: {
          format: format.toLowerCase(),
          tournamentId: tournamentId
        },
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (response.status !== 200) {
      return {
        statusCode: response.status,
        body: {
          message: 'No user registration report found'
        }
      };
    }

    return {
      statusCode: response.status,
      body: response.data
    };
  } catch (error) {
    console.error('Error fetching user registration report:', error);
    return {
      statusCode: 500,
      body: {
        message: 'Failed to fetch user registration report'
      }
    };
  }
};
