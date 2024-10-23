import {
  useMutation,
  UseMutationResult,
  useQueryClient
} from '@tanstack/react-query';
import { createSubRoleCategory } from '@/react-query/api/roleCategories/createSubRoleCategory'; // Adjust the import path accordingly
import {
  ICreateSubRoleCategoryResponse,
  UseCreateSubRoleCategoryOptions
} from '@/interface/subrole-category/createSubRoleCategory';

export const useCreateSubRoleCategory = (): UseMutationResult<
  ICreateSubRoleCategoryResponse,
  Error,
  UseCreateSubRoleCategoryOptions
> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['createSubRoleCategory'],
    mutationFn: async ({
      token,
      roleCategoryId,
      engName,
      arbName,
      maxUsers,
      supervisor,
      accessZones
    }: UseCreateSubRoleCategoryOptions): Promise<ICreateSubRoleCategoryResponse> => {
      const response = await createSubRoleCategory(
        token,
        roleCategoryId,
        engName,
        arbName,
        maxUsers,
        supervisor,
        accessZones
      );

      if (!response.ok) {
        throw new Error(response.message);
      }

      console.log('Response from useCreateSubRoleCategory:', response);

      return response;
    },
    onSuccess: () => {
      queryClient.refetchQueries({
        queryKey: ['subRoleCategories', 'roleCategories']
      });
    }
  });
};
