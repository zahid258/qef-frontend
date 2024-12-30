import {
  useMutation,
  UseMutationResult,
  useQueryClient
} from '@tanstack/react-query';
import { registerUserToUnassignedSubRole } from '@/react-query/api/form/registerUserToUnassignedSubrole';

interface UseRegisterUserToUnassignedSubRoleOptions {
  token: string;
  userData: {
    first_name: string;
    last_name: string;
    tournamentId: number | undefined;
  };
}

export const useRegisterUserToUnassignedSubRole = (): UseMutationResult<
  { message: string },
  Error,
  UseRegisterUserToUnassignedSubRoleOptions
> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['registerUserToUnassignedSubRole'],
    mutationFn: async ({
      token,
      userData
    }: UseRegisterUserToUnassignedSubRoleOptions) =>
      registerUserToUnassignedSubRole(token, userData),
    onSuccess: () => {
      queryClient.refetchQueries({
        queryKey: ['users']
      });
      queryClient.refetchQueries({ queryKey: ['AllUserRole'] });
    }
  });
};
