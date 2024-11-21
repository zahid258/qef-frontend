import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { Input } from '../ui/input';
import DeleteEntityModal from './delete-entity-modal';

type VerifyIdentityModalProps = {
  isModalOpen: boolean;
  closeModal: () => void;
  entityName: string;
  onDelete: () => void;
};

const VerifyIdentityModal = ({
  isModalOpen,
  closeModal,
  entityName,
  onDelete
}: VerifyIdentityModalProps) => {
  const [password, setPassword] = useState('');
  const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);

  const handlePasswordChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(event.target.value);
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
              entering your password before proceeding to delete a {entityName}.
            </p>
            <Input
              type="password"
              value={password}
              onChange={handlePasswordChange}
              className="mt-4 w-full rounded-md border border-gray-300 p-2"
              placeholder="Enter your password"
              label=""
            />
          </div>
          <div className="mt-6 flex flex-col space-y-4">
            <Button
              className="w-full bg-red-600 text-white hover:bg-red-900"
              onClick={() => setDeleteModalOpen(true)}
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
      <DeleteEntityModal
        isModalOpen={isDeleteModalOpen}
        closeModal={() => {
          setDeleteModalOpen(false);
          closeModal();
        }}
        entityName={entityName}
        onConfirmDelete={onDelete}
      />
    </>
  );
};

export default VerifyIdentityModal;
