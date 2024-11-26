import fetcher from '@/lib/axios/axiosFetcher';

export interface RejectionReason {
  id: number;
  label: string;
  created_at: string;
  updated_at: string;
}

export interface RejectionReasonsResponse {
  reasons: RejectionReason[];
  ok: boolean;
}

export const getAllRejectionReasons = async (
  token: string
): Promise<RejectionReasonsResponse> => {
  try {
    const response = await fetcher.get<RejectionReasonsResponse>(
      '/api/v1/rejection-reasons',
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (response.status !== 200) {
      throw new Error('Failed to fetch rejection reasons');
    }

    return response.data;
  } catch (error) {
    console.error('Error fetching rejection reasons:', error);
    throw new Error('Failed to fetch rejection reasons');
  }
};
