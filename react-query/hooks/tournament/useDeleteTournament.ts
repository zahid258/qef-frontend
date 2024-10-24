import {
  useMutation,
  UseMutationResult,
  useQueryClient
} from '@tanstack/react-query';
import { deleteTournament } from '@/react-query/api/tournament/deleteTournament';

interface IDeleteTournamentResponse {
  message: string;
}

interface DeleteTournamentVariables {
  token: string;
  tournamentId: string;
}

export const useDeleteTournament = (): UseMutationResult<
  IDeleteTournamentResponse,
  Error,
  DeleteTournamentVariables
> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ token, tournamentId }: DeleteTournamentVariables) =>
      deleteTournament(token, tournamentId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tournaments'] });
    }
  });
};
