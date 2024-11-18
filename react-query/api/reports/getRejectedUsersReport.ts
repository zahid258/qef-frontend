import fetcher from '@/lib/axios/axiosFetcher';

interface IGetRejectedUsersReportRequest {
  format: 'pdf' | 'csv' | 'excel';
}

export const getRejectedUsersReport = async (
  { format }: IGetRejectedUsersReportRequest,
  token: string
) => {
  try {
    const response = await fetcher.get(
      '/api/v1/reports/user-registration-report',
      {
        params: { format: format.toLowerCase(), isUser: 'rejected' },
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (response.status !== 200) {
      return {
        statusCode: response.status,
        body: {
          message: 'No rejected users report found'
        }
      };
    }

    return {
      statusCode: response.status,
      body: response.data
    };
  } catch (error) {
    console.error('Error fetching rejected users report:', error);
    return {
      statusCode: 500,
      body: {
        message: 'Failed to fetch rejected users report'
      }
    };
  }
};
