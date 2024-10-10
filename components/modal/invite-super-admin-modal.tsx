import toast from 'react-hot-toast';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';

type CreateTournamentModalProps = {
  isModalOpen: boolean;
  closeModal: () => void;
};

const InviteSuperAdminModal = ({
  isModalOpen,
  closeModal
}: CreateTournamentModalProps) => {
  const handleInviteUser = () => {
    toast.success(
      'An invitation has been sent to [Full Name]. Once fully registered, their account will be enabled and active'
    );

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
            You are about to invite this user to become a Super Admin. Super
            Admins have full control over the system, including the ability to
            manage all existing accounts, invite new users, and remove or edit
            users.
          </p>
          <br />
          <p>
            By confirming this action, you will grant the user these privileges.
            Please note that even after the invitation, you will have the option
            to temporarily disable their account or permanently revoke their
            access and delete their account later if necessary.
          </p>
          <br />
          <p>
            Do you want to proceed with inviting this user to be a Super Admin?
          </p>
        </div>
        <div className="mt-6 flex flex-col space-y-4">
          <Button
            onClick={handleInviteUser} // Attach the function to the button
            className="w-full bg-red-600 text-white hover:bg-red-900"
          >
            Invite user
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

export default InviteSuperAdminModal;
