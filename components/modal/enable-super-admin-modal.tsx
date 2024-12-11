import ButtonLoader from '../loaders/ButtonLoader';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';

type VerifyIdentityModalProps = {
  isModalOpen: boolean;
  closeModal: () => void;
  onConfirm: () => void;
  isPending?: boolean;
};

const EnableSuperAdminModal = ({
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
            Enable Super Admin
          </DialogTitle>
        </DialogHeader>
        <div className="text-sm text-gray-700">
          <p>
            Important: You are about to grant super admin privileges to this
            account. This will provide complete system access with the highest
            level of administrative rights, including individual management, system
            configuration, and security controls. Please ensure this action is
            authorized and the account holder is trusted with these critical
            permissions.
          </p>
        </div>
        <div className="mt-6 flex flex-col space-y-4">
          <Button onClick={onConfirm} className="w-full" disabled={isPending}>
            {isPending ? <ButtonLoader /> : 'Enable Super Admin'}
          </Button>
          <Button variant="faded" onClick={closeModal} className="w-full">
            Cancel
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default EnableSuperAdminModal;
