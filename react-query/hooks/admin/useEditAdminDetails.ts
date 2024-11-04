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
  status?: string;
  assignedCategories?: number[];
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
    mutationFn: ({
      userId,
      email,
      firstName,
      lastName,
      status,
      assignedCategories
    }) =>
      editAdminUser(
        {
          userId,
          email,
          firstName,
          lastName,
          status,
          assignedCategories
        },
        token
      ),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['adminUsers'] });
    }
  });
};
