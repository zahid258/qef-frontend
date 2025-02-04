// hooks/useRegisterUser.ts
import {
  useMutation,
  UseMutationResult,
  useQueryClient
} from '@tanstack/react-query';
import { registerUser } from '@/react-query/api/form/registerUser';

export interface UseRegisterUserOptions {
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
  affiliation?: string;
  nationality?: string;
  gender?: string;
  roleCategoryId: string;
  subRoleCategoryId: string;
  profileImage?: File | undefined;
  status?: boolean;
  tournamentId?: string;
  tournamentName?: string;
  externalForm?: boolean;
  accessZones?: number[];
  fei_number?: string;
}

interface RegisterUserResponse {
  registrationNumber: any;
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
    mutationFn: (data: UseRegisterUserOptions) => registerUser(data),
    onSuccess: () => {
      queryClient.refetchQueries({
        queryKey: ['users']
      });
      queryClient.refetchQueries({ queryKey: ['AllUserRole'] });
    }
  });
};
