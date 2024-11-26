import fetcher from '@/lib/axios/axiosFetcher';

interface RegisterUserPayload {
  email: string;
  first_name: string;
  last_name: string;
  arb_first_name?: string;
  arb_last_name?: string;
  phone_number?: string;
  occupation?: string;
  national_id?: string;
  roleCategoryId: string;
  subRoleCategoryId: string;
  profileImage?: File | undefined; 
  status?: boolean;
}

export const registerUser = async (data: RegisterUserPayload) => {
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
  formData.append('subRoleCategoryId', data.subRoleCategoryId);
  formData.append('status', data.status ? 'true' : 'false');

  // Append image file (if provided)
  if (data.profileImage) {
    formData.append('profileImage', data.profileImage);
  }

  const response = await fetcher.post(
    `/api/v1/form/${data.roleCategoryId}/register-user`,
    formData,
    {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    }
  );

  return response.data;
};
