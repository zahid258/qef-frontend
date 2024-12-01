import {
  useMutation,
  UseMutationResult,
  useQueryClient
} from '@tanstack/react-query';
import { updateForm } from '@/react-query/api/form/updateForm';

interface UseGenerateFormOptions {
  roleCategoryId: string;
  formFields: number[];
  token: string;
}

interface GenerateFormResponse {
  message: string;
  formLink: string;
}

export const useUpdateForm = (): UseMutationResult<
  GenerateFormResponse,
  Error,
  UseGenerateFormOptions
> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['generateForm'],
    mutationFn: ({
      roleCategoryId,
      formFields,
      token
    }: UseGenerateFormOptions) => updateForm(roleCategoryId, formFields, token),
    onSuccess: () => {
      queryClient.refetchQueries({
        queryKey: ['roleCategories']
      });
      queryClient.refetchQueries({
        queryKey: ['formFields']
      });
    }
  });
};
