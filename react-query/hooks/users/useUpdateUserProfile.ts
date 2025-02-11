// hooks/useUpdateUserProfile.ts
import {
  useMutation,
  UseMutationResult,
  useQueryClient
} from '@tanstack/react-query';
import { updateUserProfile } from '@/react-query/api/users/updateUserProfile';

interface UseUpdateUserProfileOptions {
  userId: string;
  token: string;
  removeImage: boolean;
  email?: string;
  first_name?: string;
  last_name?: string;
  phone_number?: string;
  designation?: string;
  passport_number?: string;
  national_id?: string;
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

interface UpdateUserProfileResponse {
  message: string;
  data: any;
}

export const useUpdateUserProfile = (
  token: string
): UseMutationResult<
  UpdateUserProfileResponse,
  Error,
  UseUpdateUserProfileOptions
> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['updateUserProfile'],
    mutationFn: (data: UseUpdateUserProfileOptions) =>
      updateUserProfile(data, token),
    onSuccess: () => {
      queryClient.refetchQueries({
        queryKey: ['users']
      });
    }
  });
};
