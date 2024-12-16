import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';

type InviteSuperAdminModalProps = {
  isModalOpen: boolean;
  closeModal: () => void;
  onInvite: () => void;
};

const InviteSuperAdminModal = ({
  isModalOpen,
  closeModal,
  onInvite
}: InviteSuperAdminModalProps) => {
  const handleInviteUser = () => {
    onInvite();
    closeModal();
  };

  return (
    <Dialog open={isModalOpen} onOpenChange={closeModal}>
      <DialogContent className="bg-white text-black">
        <DialogHeader>
          <DialogTitle className="text-2xl font-medium text-black">
            Invite Super Admin
          </DialogTitle>
        </DialogHeader>
        <div className="text-sm text-gray-700">
          <p>
            You are about to invite this individual to become a Super Admin. Super
            Admins have full control over the system, including the ability to
            manage all existing accounts, invite new people, and remove or edit
            people.
          </p>
          <br />
          <p>
            By confirming this action, you will grant the individual these privileges.
            Please note that even after the invitation, you will have the option
            to temporarily disable their account or permanently revoke their
            access and delete their account later if necessary.
          </p>
          <br />
          <p>
            Do you want to proceed with inviting this individual to be a Super Admin?
          </p>
        </div>
        <div className="mt-6 flex flex-col space-y-4">
          <Button onClick={handleInviteUser} className="w-full">
            Invite Super Admin
          </Button>
          <Button variant="faded" onClick={closeModal} className="w-full">
            Cancel
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default InviteSuperAdminModal;
