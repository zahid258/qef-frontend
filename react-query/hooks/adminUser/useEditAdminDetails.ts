import {
  useMutation,
  UseMutationResult,
  useQueryClient
} from '@tanstack/react-query';
import { editAdminDetails } from '@/react-query/api/adminUser/editAdminDetails';

interface IUpdateAdminResponse {
  message: string;
  user?: {
    user_id: number;
    email?: string;
    first_name?: string;
    last_name?: string;
    arb_first_name?: string;
    arb_last_name?: string;
    phone_number?: string;
    national_id?: string;
    occupation?: string;
  };
}

interface UseUpdateAdminUserProfileOptions {
  token: string;
}

interface UpdateAdminUserProfileVariables {
  userId: number;
  email?: string;
  password?: string;
  first_name?: string;
  last_name?: string;
  arb_first_name?: string;
  arb_last_name?: string;
  phone_number?: string;
  national_id?: string;
  occupation?: string;
  assignedCategories?: string[];
}

export const useUpdateAdminUserProfile = ({
  token
}: UseUpdateAdminUserProfileOptions): UseMutationResult<
  IUpdateAdminResponse,
  Error,
  UpdateAdminUserProfileVariables
> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['updateAdminUserProfile'],
    mutationFn: ({
      userId,
      email,
      password,
      first_name,
      last_name,
      arb_first_name,
      arb_last_name,
      phone_number,
      national_id,
      occupation
    }) =>
      editAdminDetails(
        {
          userId,
          email,
          password,
          first_name,
          last_name,
          arb_first_name,
          arb_last_name,
          phone_number,
          national_id,
          occupation
        },
        token
      ),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['adminUsers'] });
      queryClient.invalidateQueries({ queryKey: ['superAdminUsers'] });
    }
  });
};
