import fetcher from '@/lib/axios/axiosFetcher';

interface IGetUserRegistrationReportRequest {
  format: 'pdf' | 'csv' | 'excel';
  tournamentId: number;
}

export const getRoleCategoryUserNumberReport = async (
  { format, tournamentId }: IGetUserRegistrationReportRequest,
  token: string
) => {
  try {
    const response = await fetcher.get(
      `/api/v1/reports/sub-role-categories-count`,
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
          message: 'No individual registration report found'
        }
      };
    }

    return {
      statusCode: response.status,
      body: response.data
    };
  } catch (error) {
    console.error('Error fetching individual registration report:', error);
    return {
      statusCode: 500,
      body: {
        message: 'Failed to fetch individual registration report'
      }
    };
  }
};
