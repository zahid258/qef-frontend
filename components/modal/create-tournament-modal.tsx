import Link from 'next/link';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';

type CreateTournamentModalProps = {
  isModalOpen: boolean;
  closeModal: () => void;
};

const CreateTournamentModal = ({
  isModalOpen,
  closeModal
}: CreateTournamentModalProps) => {
  return (
    <Dialog open={isModalOpen} onOpenChange={closeModal}>
      <DialogContent className="bg-white text-black">
        <DialogHeader>
          <DialogTitle className="text-2xl font-medium text-black">
            Create New Tournament
          </DialogTitle>
        </DialogHeader>
        <div className="text-sm text-gray-700">
          You are about to create a new tournament. Would you like to manually
          create one, or duplicate an existing tournament?
        </div>
        <div className="mt-6 flex flex-col space-y-4">
          <Link href="/create">
            <Button variant="faded" className="w-full">
              Create tournament manually
            </Button>
          </Link>
          {/* <Link href="/duplicate">
            <Button variant="faded" className="w-full">
              Duplicate an existing tournament
            </Button>
          </Link> */}
          <Button onClick={closeModal} className="w-full">
            Cancel
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CreateTournamentModal;
