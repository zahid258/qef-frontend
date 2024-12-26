import fetcher from '@/lib/axios/axiosFetcher';
import { GetBadgeTemplatesResponse } from '@/interface/badges/getBadgeTemplates';

export const getAllBadgeTemplates = async (
  tournamentId: number | undefined,
  token: string
): Promise<GetBadgeTemplatesResponse> => {
  try {
    const response = await fetcher.get<GetBadgeTemplatesResponse>(
      `/api/v1/badges/badge-templates/${tournamentId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (response.status !== 200) {
      throw new Error('Failed to fetch badge templates');
    }

    return response.data; // Return the entire response data
  } catch (error) {
    console.error('Error fetching badge templates:', error);
    throw new Error('Failed to fetch badge templates');
  }
};
