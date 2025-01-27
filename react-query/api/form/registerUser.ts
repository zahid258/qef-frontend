import fetcher from '@/lib/axios/axiosFetcher';
import toast from 'react-hot-toast';

interface RegisterUserPayload {
  token?: string;
  email: string;
  first_name: string;
  last_name: string;
  arb_first_name?: string;
  arb_last_name?: string;
  phone_number?: string;
  occupation?: string;
  national_id?: string;
  passport_number?: string;
  roleCategoryId: string;
  subRoleCategoryId: string;
  profileImage?: File | undefined;
  status?: boolean;
  tournamentId?: string;
  tournamentName?: string;
  affiliation?: string;
  nationality?: string;
  gender?: string;
  externalForm?: boolean;
  accessZones?: number[];
  fei_number?: string;
}

export const registerUser = async (data: RegisterUserPayload) => {
  try {
    const formData = new FormData();

    // Append regular fields
    formData.append('email', data.email);
    formData.append('first_name', data.first_name);
    formData.append('last_name', data.last_name);
    formData.append('arb_first_name', data.arb_first_name || '');
    formData.append('arb_last_name', data.arb_last_name || '');
    formData.append('phone_number', data.phone_number || '');
    formData.append('occupation', data.occupation || '');
    formData.append('national_id', data.national_id || '');
    formData.append('passport_number', data.passport_number || '');
    formData.append('roleCategoryId', data.roleCategoryId);
    formData.append('subRoleCategoryId', data.subRoleCategoryId);
    formData.append('status', data.status ? 'true' : 'false');
    formData.append('externalForm', data.externalForm ? 'true' : 'false');
    formData.append('tournamentId', data?.tournamentId || '');
    formData.append('tournamentName', data?.tournamentName || '');
    formData.append('affiliation', data.affiliation || '');
    formData.append('nationality', data.nationality || '');
    formData.append('gender', data.gender || '');
    formData.append('fei_number', data.fei_number || '');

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

    const token = data.token || undefined;

    const response = await fetcher.post(
      `/api/v1/form/${data.roleCategoryId}/register-user`,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: token ? `Bearer ${token}` : undefined
        }
      }
    );

    toast.success(response.data.message || 'User registered successfully!');

    return response.data;
  } catch (error: any) {
    const errorMessage =
      error?.response?.data?.message || 'Failed to create individual';
    throw new Error(errorMessage);
  }
};
