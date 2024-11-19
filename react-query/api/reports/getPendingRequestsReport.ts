import fetcher from '@/lib/axios/axiosFetcher';

interface IGetPendingRequestsReportRequest {
  format: 'pdf' | 'csv' | 'excel';
  tournamentId: any;
}

export const getPendingRequestsReport = async (
  { format, tournamentId }: IGetPendingRequestsReportRequest,
  token: string
) => {
  try {
    const response = await fetcher.get(
      '/api/v1/reports/user-registration-report',
      {
        params: {
          tournamentId,
          format: format.toLowerCase(),
          isUser: 'pending'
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
          message: 'No pending requests report found'
        }
      };
    }

    return {
      statusCode: response.status,
      body: response.data
    };
  } catch (error) {
    console.error('Error fetching pending requests report:', error);
    return {
      statusCode: 500,
      body: {
        message: 'Failed to fetch pending requests report'
      }
    };
  }
};
