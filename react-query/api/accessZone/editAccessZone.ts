import fetcher from '@/lib/axios/axiosFetcher';

export const editAccessZone = async ({
  token,
  id,
  tournamentId,
  name,
  abbreviation,
  icon,
  requiresApproval,
  isProtected
}: {
  token: string;
  id: string;
  tournamentId: string;
  name: string;
  abbreviation?: string;
  icon?: string;
  requiresApproval?: boolean;
  isProtected?: boolean;
}) => {
  try {
    const response = await fetcher.put(
      `/api/v1/access-zone/edit`,
      {
        id,
        tournamentId,
        name,
        abbreviation,
        icon,
        requiresApproval,
        isProtected
      },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );
    return response.data.accessZone;
  } catch (error) {
    console.error('Error updating access zone:', error);
    throw new Error('Error updating access zone');
  }
};
