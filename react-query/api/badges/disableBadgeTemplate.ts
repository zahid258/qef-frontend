import fetcher from '@/lib/axios/axiosFetcher';

export const setBadgeTemplateInactive = async (
  token: string,
  templateId: string
): Promise<void> => {
  try {
    const response = await fetcher.put<void>(
      `/api/v1/badges/badge-templates/${templateId}/status/inactive`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (response.status !== 200) {
      throw new Error('Failed to set badge template status to inactive');
    }
  } catch (error) {
    console.error('Error setting badge template inactive:', error);
    throw new Error('Failed to set badge template status to inactive');
  }
};
