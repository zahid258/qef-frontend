import React, { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import toast from 'react-hot-toast';
import { CustomUser } from '@/auth.config';
import { useVerifyUserPassword } from '@/react-query/hooks/adminUser/useVerifyPassword';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { Input } from '../ui/input';
import ButtonLoader from '../loaders/ButtonLoader';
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
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const email = user?.email;
  const token = user?.token;

  const {
    mutate: verifyPassword,
    isPending,
    isSuccess,
    isError
  } = useVerifyUserPassword();

  const handlePasswordChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(event.target.value);
    setErrorMessage(null);
  };

  const handleDeleteClick = () => {
    if (!token || !email || !password) {
      setErrorMessage('Please fill in your password to proceed.');
      return;
    }

    verifyPassword({ token, email, password });
  };

  useEffect(() => {
    if (isError) {
      toast.error('Invalid Password. Please try again.');
      closeModal();
    }

    if (isSuccess) {
      setDeleteModalOpen(true);
    }
  }, [isSuccess, isError]);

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
            {errorMessage && (
              <p className="mt-2 text-sm text-red-500">{errorMessage}</p>
            )}
          </div>
          <div className="mt-6 flex flex-col space-y-4">
            <Button
              className="w-full"
              onClick={handleDeleteClick}
              disabled={isPending}
            >
              {isPending ? <ButtonLoader /> : 'Delete'}
            </Button>
            <Button variant="faded" onClick={closeModal} className="w-full">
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
