import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';

type VerifyIdentityModalProps = {
  isModalOpen: boolean;
  closeModal: () => void;
  onConfirm: () => void;
};

const EnableSupervisorModal = ({
  isModalOpen,
  closeModal,
  onConfirm
}: VerifyIdentityModalProps) => {
  return (
    <Dialog open={isModalOpen} onOpenChange={closeModal}>
      <DialogContent className="bg-white text-black">
        <DialogHeader>
          <DialogTitle className="text-2xl font-medium text-black">
            Enable Supervisor
          </DialogTitle>
        </DialogHeader>
        <div className="text-sm text-gray-700">
          <p>
            You are about to restore administrative privileges to this account.
            Once enabled, the Supervisor will have access to system management
            features and individual controls according to their assigned role
            permissions. Please confirm that you want to proceed with enabling
            this Supervisor account.
          </p>
        </div>
        <div className="mt-6 flex flex-col space-y-4">
          <Button onClick={onConfirm} className="w-full">
            Enable Supervisor
          </Button>
          <Button variant="faded" onClick={closeModal} className="w-full">
            Cancel
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default EnableSupervisorModal;
