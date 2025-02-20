import fetcher from '@/lib/axios/axiosFetcher';

interface UpdateUserPayload {
  userId: string;
  token: string;
  removeImage: boolean;
  email?: string;
  first_name?: string;
  last_name?: string;
  phone_number?: string;
  designation?: string;
  national_id?: string;
  passport_number?: string;
  arb_first_name?: string;
  arb_last_name?: string;
  nationality?: string;
  gender?: string;
  affiliation?: string;
  roleCategoryId?: string;
  subRoleCategoryId?: string;
  perviousSubCategoryId?: string;
  profileImage?: File | undefined;
  accessZones?: number[];
  collected?: boolean;
  role?: string;
  tournamentId?: string;
  fei_number?: string;
}

export const updateUserProfile = async (
  data: UpdateUserPayload,
  token: string
) => {
  try {
    const formData = new FormData();

    // Append regular fields
    formData.append('email', data.email || '');
    formData.append('firstName', data.first_name || '');
    formData.append('lastName', data.last_name || '');
    formData.append('phoneNumber', data.phone_number || '');
    formData.append('designation', data.designation || '');
    formData.append('nationalId', data.national_id || '');
    formData.append('passportNumber', data.passport_number || '');
    formData.append('arbFirstName', data.arb_first_name || '');
    formData.append('arbLastName', data.arb_last_name || '');
    formData.append('nationality', data.nationality || '');
    formData.append('gender', data.gender || '');
    formData.append('affiliation', data.affiliation || '');
    formData.append('collected', String(data.collected || false));

    formData.append('roleCategoryId', data.roleCategoryId || '');
    formData.append('subRoleCategoryId', data.subRoleCategoryId || '');
    formData.append('perviousSubCategoryId', data.perviousSubCategoryId || '');
    formData.append('tournamentId', data.tournamentId || '');
    formData.append('feiNumber', data.fei_number || '');
    formData.append('removeImage', data.removeImage ? 'true' : 'false');

    if (data.role) {
      formData.append('role', data?.role || '');
    }

    // Append image file (if provided)
    if (data.profileImage) {
      formData.append('profileImage', data.profileImage);
    }

    // Append access zones (if provided)
    if (data.accessZones?.length) {
      data.accessZones.forEach((zoneId) => {
        formData.append('accessZones[]', String(zoneId));
      });
    }

    const response = await fetcher.put(
      `/api/v1/users/${data.userId}/update-profile`,
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      }
    );

    return response.data;
  } catch (error: any) {
    const errorMessage =
      error?.response?.data?.message || 'Failed to update user profile';
    throw new Error(errorMessage);
  }
};
