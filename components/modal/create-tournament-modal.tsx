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
          <Link href={'/create'}>
            <Button className="w-full bg-gray-200 text-gray-800 hover:bg-gray-300">
              Create tournament manually
            </Button>
          </Link>
          <Link href={'/duplicate'}>
            <Button className="w-full bg-gray-200 text-gray-800 hover:bg-gray-300">
              Duplicate an existing tournament
            </Button>
          </Link>
          <Button
            onClick={closeModal}
            className="w-full bg-maroon text-white hover:bg-red-900"
          >
            Cancel
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CreateTournamentModal;
