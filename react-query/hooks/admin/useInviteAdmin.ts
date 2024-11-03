import {
  useMutation,
  UseMutationResult,
  useQueryClient
} from '@tanstack/react-query';
import { inviteAdmin } from '@/react-query/api/admin/inviteAdmin';

interface IInviteAdminRequest {
  email: string;
  fullName: string;
}

interface IAdminUserResponse {
  message: string;
  status: boolean;
}

interface InviteAdminVariables extends IInviteAdminRequest {
  token: string;
}

export const useInviteAdmin = (): UseMutationResult<
  IAdminUserResponse,
  Error,
  InviteAdminVariables
> => {
  const queryClient = useQueryClient();
  return useMutation<IAdminUserResponse, Error, InviteAdminVariables>({
    mutationFn: ({ token, fullName, email }: InviteAdminVariables) =>
      inviteAdmin(token, fullName, email),
    onSuccess: () => {
      queryClient.refetchQueries({ queryKey: ['adminUsers'] });
    }
  });
};
