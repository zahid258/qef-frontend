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
}

export const useInviteNewAdmin = (): UseMutationResult<
  IAdminUserResponse,
  Error,
  InviteAdminVariables
> => {
  const queryClient = useQueryClient();
  return useMutation<IAdminUserResponse, Error, InviteAdminVariables>({
    mutationFn: ({ token, fullName, email }: InviteAdminVariables) =>
      inviteNewAdmin(token, fullName, email),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['adminUsers'] });
    }
  });
};
