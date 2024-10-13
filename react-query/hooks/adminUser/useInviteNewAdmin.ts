import { useMutation, UseMutationResult } from '@tanstack/react-query';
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
  IAdminUserResponse, // Use the actual response type here
  Error,
  InviteAdminVariables
> => {
  return useMutation<IAdminUserResponse, Error, InviteAdminVariables>({
    mutationFn: ({ token, fullName, email }: InviteAdminVariables) =>
      inviteNewAdmin(token, fullName, email) // This will now correctly call your endpoint
  });
};
