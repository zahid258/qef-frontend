import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { createUsers } from '@/react-query/api/users/createUsers';
import {
  ICreateUserPayload,
  ICreateUserResponse,
  ICreateUsersPayload
} from '@/interface/users/createUser';

interface UseCreateUserOptions {
  token: string;
}

export const useCreateUsers = ({
  token
}: UseCreateUserOptions): UseMutationResult<
  ICreateUserResponse,
  Error,
  any
> => {
  return useMutation({
    mutationFn: (userData: ICreateUsersPayload) => createUsers(token, userData),
    onError: (error) => {
      console.error('User creation failed:', error);
    }
  });
};
