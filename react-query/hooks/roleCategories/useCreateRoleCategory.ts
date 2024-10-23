import {
  useMutation,
  UseMutationResult,
  useQueryClient
} from '@tanstack/react-query';
import { createRoleCategory } from '@/react-query/api/roleCategories/createRoleCategory';

interface IAdmin {
  user_id: number;
  first_name: string;
  last_name: string;
}

interface IRoleCategory {
  roleCategoryId: number;
  engName: string;
  arbName: string;
  admins: IAdmin[];
}

interface ICreateRoleCategoryResponse {
  ok: boolean;
  message: string;
  data: IRoleCategory;
}

interface UseCreateRoleCategoryOptions {
  token: string;
  tournamentId: string;
  engName: string;
  arbName: string;
  adminIds: string[];
}

export const useCreateRoleCategory = (): UseMutationResult<
  ICreateRoleCategoryResponse,
  Error,
  UseCreateRoleCategoryOptions
> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['createRoleCategory'],
    mutationFn: async ({
      token,
      tournamentId,
      engName,
      arbName,
      adminIds
    }: UseCreateRoleCategoryOptions): Promise<ICreateRoleCategoryResponse> => {
      const response = await createRoleCategory(
        token,
        tournamentId,
        engName,
        arbName,
        adminIds
      );
      if (!response.ok) {
        throw new Error(response.message);
      }

      console.log('Response from useCreateRoleCategory:', response);
      return response;
    },
    onSuccess: () => {
      queryClient.refetchQueries({
        queryKey: ['roleCategories']
      });
    }
  });
};
