// hooks/useRegisterUser.ts
import {
  useMutation,
  UseMutationResult,
  useQueryClient
} from '@tanstack/react-query';
import { registerUser } from '@/react-query/api/form/registerUser';

interface UseRegisterUserOptions {
  email: string;
  first_name: string;
  last_name: string;
  arb_first_name?: string;
  arb_last_name?: string;
  phone_number?: string;
  occupation?: string;
  national_id?: string;
  affiliation?: string;
  roleCategoryId: string;
  subRoleCategoryId: string;
  profileImage?: File | undefined;
  status?: boolean;
}

interface RegisterUserResponse {
  message: string;
}

export const useRegisterUser = (): UseMutationResult<
  RegisterUserResponse,
  Error,
  UseRegisterUserOptions
> => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ['registerUser'],
    mutationFn: ({
      email,
      first_name,
      last_name,
      arb_first_name,
      arb_last_name,
      phone_number,
      occupation,
      national_id,
      roleCategoryId,
      subRoleCategoryId,
      profileImage,
      status
    }: UseRegisterUserOptions) =>
      registerUser({
        email,
        first_name,
        last_name,
        arb_first_name,
        arb_last_name,
        phone_number,
        occupation,
        national_id,
        roleCategoryId,
        subRoleCategoryId,
        profileImage,
        status
      }),
    onSuccess: () => {
      queryClient.refetchQueries({
        queryKey: ['users']
      });
    }
  });
};
