import fetcher from '@/lib/axios/axiosFetcher';

export const editAccessZone = async ({
  token,
  id,
  tournamentId,
  name,
  abbreviation,
  icon,
  color,
  requiresApproval,
  isProtected,
  removeIcon
}: {
  token: string;
  id: string;
  tournamentId: string;
  name: string;
  abbreviation?: string;
  icon?: File;
  color: string;
  requiresApproval?: boolean;
  isProtected?: boolean;
  removeIcon?: boolean;
}) => {
  try {
    const formData = new FormData();
    formData.append('id', id);
    formData.append('tournamentId', tournamentId);
    formData.append('name', name);
    if (abbreviation) formData.append('abbreviation', abbreviation);
    if (icon) formData.append('icon', icon);
    formData.append('color', color);
    if (requiresApproval !== undefined)
      formData.append('requiresApproval', String(requiresApproval));
    if (isProtected !== undefined)
      formData.append('isProtected', String(isProtected));
    if (removeIcon !== undefined)
      formData.append('removeIcon', String(removeIcon));

    const response = await fetcher.put(`/api/v1/access-zone/edit`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'multipart/form-data'
      }
    });

    return response.data.accessZone;
  } catch (error: any) {
    console.error('Error updating access zone:', error);
    if (error?.status == 409 && error?.response?.data?.message) {
      throw new Error(`${error?.response?.data?.message}`);
    } else {
      throw new Error('Error updating access zone');
    }
  }
};
