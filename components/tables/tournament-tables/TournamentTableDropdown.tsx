import { useState } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import ThreeDot from '@/components/ui/ThreeDot';

type Props = {
  tournament: any;
  handleDuplicateTournament: (selectedTournament: any) => void;
  openVerifyIdentityModal: (tournamentId: number) => void;
  handleTournamentStatusUpdate: (data: any, status: string) => void;
};

const TournamentTableDropdown = ({
  tournament,
  handleDuplicateTournament,
  openVerifyIdentityModal,
  handleTournamentStatusUpdate
}: Props) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <DropdownMenu open={isDropdownOpen} onOpenChange={setIsDropdownOpen}>
      <DropdownMenuTrigger className="outline-none">
        <ThreeDot />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => handleDuplicateTournament(tournament)}>
          Duplicate
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => openVerifyIdentityModal(tournament.tournament_id)}
        >
          Delete
        </DropdownMenuItem>
        {tournament?.status == 'disabled' && (
          <DropdownMenuItem
            onClick={() =>
              handleTournamentStatusUpdate(tournament, tournament?.status)
            }
          >
            Enable
          </DropdownMenuItem>
        )}
        {tournament?.status == 'active' && (
          <DropdownMenuItem
            onClick={() =>
              handleTournamentStatusUpdate(tournament, tournament?.status)
            }
          >
            Disable
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default TournamentTableDropdown;
