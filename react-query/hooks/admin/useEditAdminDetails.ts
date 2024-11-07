import {
  useMutation,
  UseMutationResult,
  useQueryClient
} from '@tanstack/react-query';
import { editAdminUser } from '@/react-query/api/admin/editAdminDetails';

interface IEditAdminUserResponse {
  message: string;
  user?: {
    userId: number;
    email?: string;
    firstName?: string;
    lastName?: string;
    status?: string;
  };
}

interface UseEditAdminUserOptions {
  token: string;
}

interface EditAdminUserVariables {
  userId: number;
  email?: string;
  firstName?: string;
  lastName?: string;
  roleCategoryIds?: number[];
}

export const useEditAdminUser = ({
  token
}: UseEditAdminUserOptions): UseMutationResult<
  IEditAdminUserResponse,
  Error,
  EditAdminUserVariables
> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['editAdminUser'],
    mutationFn: ({ userId, email, firstName, lastName, roleCategoryIds }) =>
      editAdminUser(
        {
          userId,
          email,
          firstName,
          lastName,
          roleCategoryIds
        },
        token
      ),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['adminUsers'] });
    }
  });
};
