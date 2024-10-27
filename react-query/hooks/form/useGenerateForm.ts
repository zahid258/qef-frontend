import {
  useMutation,
  UseMutationResult,
  useQueryClient
} from '@tanstack/react-query';
import { generateForm } from '@/react-query/api/form/generateForm';

interface UseGenerateFormOptions {
  roleCategoryId: string;
  formFields: number[];
}

interface GenerateFormResponse {
  message: string;
  formLink: string;
}

export const useGenerateForm = (): UseMutationResult<
  GenerateFormResponse,
  Error,
  UseGenerateFormOptions
> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['generateForm'],
    mutationFn: ({ roleCategoryId, formFields }: UseGenerateFormOptions) =>
      generateForm(roleCategoryId, formFields),
    onSuccess: () => {
      queryClient.refetchQueries({
        queryKey: ['roleCategories']
      });
    }
  });
};
