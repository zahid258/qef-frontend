import fetcher from '@/lib/axios/axiosFetcher';

interface IGetUserRegistrationReportRequest {
  tournamentId: any;
  format: 'pdf' | 'csv' | 'excel';
}

export const getUserRegistrationReport = async (
  { format, tournamentId }: IGetUserRegistrationReportRequest,
  token: string
) => {
  try {
    const response = await fetcher.get(
      '/api/v1/reports/user-registration-report',
      {
        params: {
          tournamentId: tournamentId,
          format: format.toLowerCase(),
          isUser: 'all'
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
    console.error('Error fetching user registration report:', error);
    return {
      statusCode: 500,
      body: {
        message: 'Failed to fetch individual registration report'
      }
    };
  }
};
