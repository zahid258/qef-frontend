import {
  useMutation,
  UseMutationResult,
  useQueryClient
} from '@tanstack/react-query';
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
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (userData: ICreateUserPayload) => createUser(token, userData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
    onError: (error) => {
      console.error('User creation failed:', error);
    }
  });
};
