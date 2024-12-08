import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';

type DiscardInviteModalProps = {
  isModalOpen: boolean;
  closeModal: () => void;
  handleDiscard: () => void;
};

const DiscardInviteModal = ({
  isModalOpen,
  closeModal,
  handleDiscard
}: DiscardInviteModalProps) => {
  const handleDiscardAndClose = () => {
    handleDiscard();
    closeModal();
  };

  return (
    <Dialog open={isModalOpen} onOpenChange={closeModal}>
      <DialogContent className="bg-white text-black">
        <DialogHeader>
          <DialogTitle className="text-2xl font-medium text-black">
            Discard Changes
          </DialogTitle>
        </DialogHeader>
        <div className="text-sm text-gray-700">
          <p>
            Are you sure you want to discard your changes? This action cannot be undone.
          </p>
        </div>
        <div className="mt-6 flex flex-col space-y-4">
          <Button 
            onClick={handleDiscardAndClose} 
            className="w-full bg-maroon hover:bg-darkmaroon"
          >
            Discard Changes
          </Button>
          <Button 
            variant="faded" 
            onClick={closeModal} 
            className="w-full"
          >
            Cancel
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DiscardInviteModal;
