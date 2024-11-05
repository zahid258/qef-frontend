import fetcher from '@/lib/axios/axiosFetcher';

export const deleteBadgeTemplate = async (
  token: string,
  templateId: string
): Promise<void> => {
  try {
    const response = await fetcher.delete<void>(
      `/api/v1/badges/badge-templates/${templateId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (response.status !== 200) {
      throw new Error('Failed to delete badge template');
    }
  } catch (error) {
    console.error('Error deleting badge template:', error);
    throw new Error('Failed to delete badge template');
  }
};
