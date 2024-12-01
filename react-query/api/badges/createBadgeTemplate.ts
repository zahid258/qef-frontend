import { IBadgeTemplate } from '@/interface/badges/createBadgeTemplate';
import fetcher from '@/lib/axios/axiosFetcher';

export const createBadgeTemplate = async (
  token: string,
  formData: any
): Promise<IBadgeTemplate> => {
  try {
    const response = await fetcher.post<IBadgeTemplate>(
      '/api/v1/badges/badge-templates',
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      }
    );

    if (response.status !== 201) {
      throw new Error('Failed to create badge template');
    }

    return response.data;
  } catch (error: any) {
    if (error.response && error.response.data) {
      throw new Error(
        error.response.data.message || 'Failed to create badge template'
      );
    }

    throw new Error('Failed to create badge template');
  }
};
