import fetcher from '@/lib/axios/axiosFetcher';

export const setBadgeTemplateActive = async (
  token: string,
  templateId: string
): Promise<void> => {
  try {
    const response = await fetcher.put<void>(
      `/api/v1/badges/badge-templates/${templateId}/status/active`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (response.status !== 200) {
      throw new Error('Failed to set badge template status to active');
    }
  } catch (error) {
    console.error('Error setting badge template active:', error);
    throw new Error('Failed to set badge template status to active');
  }
};
