import {
  useMutation,
  UseMutationResult,
  useQueryClient
} from '@tanstack/react-query';
import { updateUserProfile } from '@/react-query/api/users/updateUserProfile';
import {
  IUpdateUserProfilePayload,
  IUpdateUserProfileResponse
} from '@/interface/users/updateUserProfile';

interface UseUpdateUserProfileOptions {
  token: string;
}

export const useUpdateUserProfile = ({
  token
}: UseUpdateUserProfileOptions): UseMutationResult<
  IUpdateUserProfileResponse,
  Error,
  { userId: number; userData: IUpdateUserProfilePayload }
> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      userId,
      userData
    }: {
      userId: number;
      userData: IUpdateUserProfilePayload;
    }) => updateUserProfile(token, userId, userData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
    }
  });
};
