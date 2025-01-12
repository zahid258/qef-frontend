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
  isLoading?: boolean; 
};

const VerifyIdentityModal = ({
  isModalOpen,
  closeModal,
  entityName,
  onDelete,
  isLoading
}: VerifyIdentityModalProps) => {
  const [password, setPassword] = useState('');
  const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [randomKey, setRandomKey] = useState(Math.random().toString());

  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const email = user?.email;
  const token = user?.token;

  const {
    mutateAsync: verifyPassword,
    isPending,
  } = useVerifyUserPassword();

  const handlePasswordChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(event.target.value);
    setErrorMessage(null);
  };

  const handleDeleteClick = async () => {
    if (!token || !email || !password) {
      setErrorMessage('Please fill in your password to proceed.');
      return;
    }

    try {
      await verifyPassword({ token, email, password });
      setDeleteModalOpen(true);
    } catch (error: any) {
      toast.error(error?.message);
    } finally {
      closeModal();
    }
  };

  useEffect(() => {
    if (isModalOpen) {
      setRandomKey(Math.random().toString());
      setPassword('');
    }
  }, [isModalOpen]);

  return (
    <>
      <Dialog
        open={isModalOpen}
        onOpenChange={(open) => {
          if (!open) {
            setPassword('');
            setErrorMessage(null);
          }
          closeModal();
        }}
      >
        <DialogContent className="bg-white text-black">
          <DialogHeader>
            <DialogTitle className="text-2xl font-medium text-black">
              Verify Identity
            </DialogTitle>
          </DialogHeader>
          <div className="text-sm text-gray-700">
            <p>
              For security purposes, please verify your identity as a Super
              Admin by entering your password before proceeding to delete an{' '}
              {entityName}.
            </p>
            <form onSubmit={(e) => e.preventDefault()}>
              <Input
                key={randomKey}
                type="password"
                value={password}
                onChange={handlePasswordChange}
                className="mt-4 w-full rounded-md border border-gray-300 p-2"
                placeholder="Enter your password"
                autoComplete="off"
                autoCapitalize="off"
                autoCorrect="off"
                spellCheck="false"
                data-form-type="other"
                name={`pwd-${randomKey}`}
              />
            </form>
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
        isLoading={isLoading}
      />
    </>
  );
};

export default VerifyIdentityModal;
