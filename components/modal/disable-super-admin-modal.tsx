import ButtonLoader from '../loaders/ButtonLoader';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';

type VerifyIdentityModalProps = {
  isModalOpen: boolean;
  closeModal: () => void;
  onConfirm: () => void;
  isPending?: boolean;
};

const DisableSuperAdminModal = ({
  isModalOpen,
  closeModal,
  onConfirm,
  isPending
}: VerifyIdentityModalProps) => {
  return (
    <Dialog open={isModalOpen} onOpenChange={closeModal}>
      <DialogContent className="bg-white text-black">
        <DialogHeader>
          <DialogTitle className="text-2xl font-medium text-black">
            Disable Super Admin
          </DialogTitle>
        </DialogHeader>
        <div className="text-sm text-gray-700">
          <p>
            Warning: You are about to disable a super admin account. This is a
            critical action that will immediately revoke all system-wide
            administrative privileges. Only another active super admin can
            restore these privileges. Please ensure this action is authorized
            and necessary before proceeding.
          </p>
        </div>
        <div className="mt-6 flex flex-col space-y-4">
          <Button onClick={onConfirm} className="w-full" disabled={isPending}>
            {isPending ? <ButtonLoader /> : ' Disable Super Admin'}
          </Button>
          <Button variant="faded" onClick={closeModal} className="w-full">
            Cancel
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DisableSuperAdminModal;
