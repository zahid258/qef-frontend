import {
  useMutation,
  UseMutationResult,
  useQueryClient
} from '@tanstack/react-query';
import { inviteAdmin } from '@/react-query/api/admin/inviteAdmin';

interface IInviteAdminRequest {
  email: string;
  fullName: string;
  assignedRoles: number[];
}

interface IAdminUserResponse {
  message: string;
  status: boolean;
}

interface InviteAdminVariables extends IInviteAdminRequest {
  token: string;
  resend?: boolean;
  tournamentId?: number;
}

export const useInviteAdmin = (): UseMutationResult<
  IAdminUserResponse,
  Error,
  InviteAdminVariables
> => {
  const queryClient = useQueryClient();

  return useMutation<IAdminUserResponse, Error, InviteAdminVariables>({
    mutationFn: ({
      token,
      fullName,
      email,
      assignedRoles,
      resend,
      tournamentId
    }: InviteAdminVariables) =>
      inviteAdmin(token, fullName, email, assignedRoles, resend, tournamentId),
    onSuccess: () => {
      queryClient.refetchQueries({ queryKey: ['adminUsers'] });
    }
  });
};
