import { useState } from 'react';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { Input } from '../ui/input';
import DeleteSuperAdminModal from './delete-super-admin-modal';

type VerifyIdentityModalProps = {
  isModalOpen: boolean;
  closeModal: () => void;
};

const VerifyIdentityModal = ({
  isModalOpen,
  closeModal
}: VerifyIdentityModalProps) => {
  const [password, setPassword] = useState('');
  const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);

  const handlePasswordChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(event.target.value);
  };

  const handleDelete = () => {
    setDeleteModalOpen(true);
    closeModal();
  };

  return (
    <>
      <Dialog open={isModalOpen} onOpenChange={closeModal}>
        <DialogContent className="bg-white text-black">
          <DialogHeader>
            <DialogTitle className="text-2xl font-medium text-black">
              Verify Identity
            </DialogTitle>
          </DialogHeader>
          <div className="text-sm text-gray-700">
            <p>
              For security purposes, please verify yourself as a Super Admin by
              entering your password before proceeding to delete a Super Admin.
            </p>
            <Input
              type="password"
              value={password}
              onChange={handlePasswordChange}
              className="mt-4 w-full rounded-md border border-gray-300 p-2"
              placeholder="Enter your password"
            />
          </div>
          <div className="mt-6 flex flex-col space-y-4">
            <Button
              onClick={handleDelete}
              className="w-full bg-red-600 text-white hover:bg-red-900"
            >
              Delete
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
      <DeleteSuperAdminModal
        isModalOpen={isDeleteModalOpen}
        closeModal={() => setDeleteModalOpen(false)}
      />
    </>
  );
};

export default VerifyIdentityModal;
