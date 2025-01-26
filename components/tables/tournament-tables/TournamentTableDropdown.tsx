import Image from 'next/image';
import { useState } from 'react';
import DisableTournamentModal from '@/components/modal/disable-tournament-modal';
import EnableTournamentModal from '@/components/modal/enable-tournament-modal';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import ThreeDot from '@/components/ui/ThreeDot';
// import Duplicate from '@/public/duplicate.svg';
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
  // handleDuplicateTournament,
  openVerifyIdentityModal,
  handleTournamentStatusUpdate
}: Props) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isDisableModalOpen, setIsDisableModalOpen] = useState(false);
  const [isEnableModalOpen, setIsEnableModalOpen] = useState(false);
  const [isPending, setIsPending] = useState(false);

  const handleStatusChange = async () => {
    setIsPending(true);

    try {
      await handleTournamentStatusUpdate(
        tournament,
        tournament?.status === 'disabled' ? 'active' : 'disabled'
      );
    } catch (error) {
      console.error('Failed to update tournament status', error);
    } finally {
      setIsPending(false);
    }
  };

  return (
    <>
      <DropdownMenu open={isDropdownOpen} onOpenChange={setIsDropdownOpen}>
        <DropdownMenuTrigger className="outline-none" disabled={isPending}>
          <ThreeDot />
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end">
          {tournament?.status === 'active' && (
            <>
              {/* <DropdownMenuItem
                onClick={() => handleDuplicateTournament(tournament)}
                className="flex items-center gap-2"
              >
                <Image src={Duplicate} alt="duplicate" width={16} height={16} />
                <span>Duplicate</span>
              </DropdownMenuItem> */}
              <DropdownMenuItem
                onClick={() => setIsDisableModalOpen(true)}
                disabled={isPending}
                className="flex items-center gap-2"
              >
                <Image src={Disable} alt="disable" width={16} height={16} />
                <span>{isPending ? 'Disabling...' : 'Disable'}</span>
              </DropdownMenuItem>
            </>
          )}

          {tournament?.status === 'disabled' && (
            <>
              <DropdownMenuItem
                onClick={() => setIsEnableModalOpen(true)}
                disabled={isPending}
                className="flex items-center gap-2"
              >
                <Image src={Enable} alt="enable" width={16} height={16} />
                <span>{isPending ? 'Enabling...' : 'Enable'}</span>
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() =>
                  openVerifyIdentityModal(tournament.tournament_id)
                }
                className="flex items-center gap-2"
              >
                <Image src={Trash} alt="delete" width={16} height={16} />
                <span>Delete</span>
              </DropdownMenuItem>
            </>
          )}
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Disable Tournament Modal */}
      <DisableTournamentModal
        isModalOpen={isDisableModalOpen}
        closeModal={() => setIsDisableModalOpen(false)}
        onConfirm={() => {
          handleStatusChange();
          setIsDisableModalOpen(false);
        }}
        isPending={isPending}
      />
      <EnableTournamentModal
        isModalOpen={isEnableModalOpen}
        closeModal={() => setIsEnableModalOpen(false)}
        onConfirm={() => {
          handleStatusChange();
          setIsEnableModalOpen(false);
        }}
        isPending={isPending}
      />
    </>
  );
};

export default TournamentTableDropdown;
