import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';

type VerifyIdentityModalProps = {
  isModalOpen: boolean;
  closeModal: () => void;
  onConfirm: () => void;
};

const EnableSuperAdminModal = ({
  isModalOpen,
  closeModal,
  onConfirm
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
            level of administrative rights, including user management, system
            configuration, and security controls. Please ensure this action is
            authorized and the account holder is trusted with these critical
            permissions.
          </p>
        </div>
        <div className="mt-6 flex flex-col space-y-4">
          <Button
            onClick={onConfirm}
            className="bg-red-600 hover:bg-red-900 w-full text-white"
          >
            Enable Super Admin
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

export default EnableSuperAdminModal;
