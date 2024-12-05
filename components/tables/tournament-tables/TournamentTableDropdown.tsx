import Image from 'next/image';
import { useState } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import ThreeDot from '@/components/ui/ThreeDot';
import Duplicate from '@/public/duplicate.svg';
import Enable from '@/public/enable-Disable.svg';
import Disable from '@/public/lock-slash.svg';
import Trash from '@/public/trash.svg';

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
          <Image src={Duplicate} alt="" className="h-4 w-4" />
          <span>Duplicate</span>
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => openVerifyIdentityModal(tournament.tournament_id)}
        >
          <Image src={Trash} alt="" className="h-4 w-4" />
          <span>Delete</span>
        </DropdownMenuItem>
        {tournament?.status == 'disabled' && (
          <DropdownMenuItem
            onClick={() =>
              handleTournamentStatusUpdate(tournament, tournament?.status)
            }
          >
            <Image src={Enable} alt="" className="h-4 w-4" />
            <span>Enable</span>
          </DropdownMenuItem>
        )}
        {tournament?.status == 'active' && (
          <DropdownMenuItem
            onClick={() =>
              handleTournamentStatusUpdate(tournament, tournament?.status)
            }
          >
            <Image src={Disable} alt="Disable" className="h-4 w-4" />
            Disable
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default TournamentTableDropdown;
