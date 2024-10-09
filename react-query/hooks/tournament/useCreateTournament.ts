import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { createTournament } from '@/react-query/api/tournament/createTournament';
import {
  ICreateTournamentRequest,
  ICreateTournamentResponse
} from '@/interface/createTournament';

interface CreateTournamentVariables extends ICreateTournamentRequest {
  token: string;
}

export const useCreateTournament = (): UseMutationResult<
  ICreateTournamentResponse,
  Error,
  CreateTournamentVariables
> => {
  return useMutation({
    mutationFn: ({ token, ...requestBody }: CreateTournamentVariables) =>
      createTournament(token, requestBody),
    onSuccess: (result) => {
      console.log('Tournament created successfully');
    },
    onError: (error: Error) => {
      console.error('Error in creating tournament');
    }
  });
};
