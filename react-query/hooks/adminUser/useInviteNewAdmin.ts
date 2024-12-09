import {
  useMutation,
  UseMutationResult,
  useQueryClient
} from '@tanstack/react-query';
import { inviteNewAdmin } from '@/react-query/api/adminUser/inviteNewAdmin';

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
  resend?: boolean;
}

export const useInviteNewAdmin = (): UseMutationResult<
  IAdminUserResponse,
  Error,
  InviteAdminVariables
> => {
  const queryClient = useQueryClient();
  return useMutation<IAdminUserResponse, Error, InviteAdminVariables>({
    mutationFn: ({ token, fullName, email, resend }: InviteAdminVariables) =>
      inviteNewAdmin(token, fullName, email, resend),
    onSuccess: () => {
      queryClient.refetchQueries({ queryKey: ['adminUsers'] });
      queryClient.refetchQueries({ queryKey: ['superAdminUsers'] });
    }
  });
};
