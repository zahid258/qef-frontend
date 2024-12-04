import {
    useMutation,
    UseMutationResult,
    useQueryClient,
  } from '@tanstack/react-query';
  import { deleteSubRoleCategory } from '@/react-query/api/roleCategories/deleteSubRoleCategory';
  
  interface UseDeleteSubRoleCategoryOptions {
    token: string;
    subRoleCategoryId: string;
  }
  
  interface DeleteSubRoleCategoryResponse {
    message: string;
  }
  
  export const useDeleteSubRoleCategory = (): UseMutationResult<
    DeleteSubRoleCategoryResponse,
    Error,
    UseDeleteSubRoleCategoryOptions
  > => {
    const queryClient = useQueryClient();
  
    return useMutation({
      mutationKey: ['deleteSubRoleCategory'],
      mutationFn: async ({
        token,
        subRoleCategoryId,
      }: UseDeleteSubRoleCategoryOptions) => {
        return deleteSubRoleCategory(token, subRoleCategoryId);
      },
      onSuccess: () => {
        queryClient.refetchQueries({
          queryKey: ['subRoleCategories'],
        });
      },
    });
  };
  