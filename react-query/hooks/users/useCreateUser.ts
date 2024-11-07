import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { createUser } from '@/react-query/api/users/createUser';
import {
  ICreateUserPayload,
  ICreateUserResponse
} from '@/interface/users/createUser';

interface UseCreateUserOptions {
  token: string;
}

export const useCreateUser = ({
  token
}: UseCreateUserOptions): UseMutationResult<
  ICreateUserResponse,
  Error,
  ICreateUserPayload
> => {
  return useMutation({
    mutationFn: (userData: ICreateUserPayload) => createUser(token, userData),
    onError: (error) => {
      console.error('User creation failed:', error);
    }
  });
};
