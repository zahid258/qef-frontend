import fetcher from '@/lib/axios/axiosFetcher';
import { IBadgeTemplate } from '@/interface/badges/createBadgeTemplate';

export const updateBadgeTemplate = async (
  token: string,
  templateId: string,
  formData: any
): Promise<IBadgeTemplate> => {
  try {
    const response = await fetcher.put<IBadgeTemplate>(
      `/api/v1/badges/badge-templates/${templateId}`,
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      }
    );

    if (response.status !== 200) {
      throw new Error('Failed to update badge template');
    }

    return response.data;
  } catch (error) {
    console.error('Error updating badge template:', error);
    throw new Error('Failed to update badge template');
  }
};
