import { CircleEllipsis } from 'lucide-react';
import { useState } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';

type Props = {
  tournament: any;
  handleDuplicateTournament: () => void;
  openVerifyIdentityModal: (tournamentId: number) => void;
};

const TournamentTableDropdown = ({
  tournament,
  handleDuplicateTournament,
  openVerifyIdentityModal
}: Props) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <DropdownMenu open={isDropdownOpen} onOpenChange={setIsDropdownOpen}>
      <DropdownMenuTrigger asChild>
        <CircleEllipsis className="cursor-pointer text-black" />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end">
        <DropdownMenuItem
          className="text-md flex cursor-pointer gap-3 p-2 hover:bg-gray-100"
          onClick={handleDuplicateTournament}
        >
          Duplicate
        </DropdownMenuItem>
        <DropdownMenuItem
          className="text-md flex cursor-pointer gap-3 p-2 hover:bg-gray-100"
          onClick={() => openVerifyIdentityModal(tournament.tournament_id)}
        >
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default TournamentTableDropdown;
