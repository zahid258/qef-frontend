import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';

type DiscardChangesModalProps = {
  isModalOpen: boolean;
  closeModal: () => void;
  entityName: string;
};

const DiscardChangesModal = ({
  isModalOpen,
  closeModal,
  entityName
}: DiscardChangesModalProps) => {
  const handleDiscard = () => {
    closeModal();
  };

  return (
    <Dialog open={isModalOpen} onOpenChange={closeModal}>
      <DialogContent className="bg-white text-black">
        <DialogHeader>
          <DialogTitle className="text-2xl font-medium text-black">
            Discard Changes to {entityName}
          </DialogTitle>
        </DialogHeader>
        <div className="text-sm text-gray-700">
          <p>
            This action cannot be undone. Are you sure you want to discard
            changes made to this {entityName.toLowerCase()}?
          </p>
        </div>
        <div className="mt-6 flex flex-col space-y-4">
          <Button
            onClick={handleDiscard}
            className="w-full bg-red-600 text-white hover:bg-red-900"
          >
            Discard changes
          </Button>
          <Button
            onClick={closeModal}
            className="w-full bg-gray-200 text-gray-800 hover:bg-gray-300"
          >
            Cancel
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DiscardChangesModal;
