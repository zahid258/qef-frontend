import { useEffect, useState } from 'react';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { Input } from '../ui/input';
import toast from 'react-hot-toast';
import { useDeleteAccessZone } from '@/react-query/hooks/accessZone/useDeleteAccessZone';
import ButtonLoader from '../loaders/ButtonLoader';
import DeleteEntityModal from './delete-entity-modal';

type VerifyIdentityModalProps = {
  isModalOpen: boolean;
  closeModal: () => void;
  entityName: string;
  zoneId: number | null;
  token: string;
};

const VerifyIdentityModal = ({
  isModalOpen,
  closeModal,
  entityName,
  zoneId,
  token
}: VerifyIdentityModalProps) => {
  const [password, setPassword] = useState('');
  const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
  const [isConfirmDelete, setConfirmDelete] = useState(false);

  const {
    mutate: deleteZone,
    isSuccess: deleteSuccess,
    isError: deleteError,
    isPending: isDeleting
  } = useDeleteAccessZone({
    token,
    zoneId: zoneId ? String(zoneId) : ''
  });

  const handlePasswordChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(event.target.value);
  };

  const handleDelete = () => {
    if (zoneId && password) {
      setDeleteModalOpen(true);
    }
  };

  const confirmDelete = () => {
    setConfirmDelete(true);
    deleteZone({
      token,
      zoneId: zoneId ? String(zoneId) : ''
    });
  };

  useEffect(() => {
    if (deleteSuccess) {
      toast.success(`${entityName} deleted successfully.`);
      setDeleteModalOpen(false);
      closeModal();
    }

    if (deleteError) {
      toast.error(`Failed to delete ${entityName}.`);
      setDeleteModalOpen(false);
    }
  }, [deleteSuccess, deleteError, closeModal, entityName]);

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
              label={''}
            />
          </div>
          <div className="mt-6 flex flex-col space-y-4">
            <Button
              onClick={handleDelete}
              className="w-full bg-red-600 text-white hover:bg-red-900"
              disabled={isDeleting || !password}
            >
              {isDeleting ? <ButtonLoader /> : 'Delete'}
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
        closeModal={() => setDeleteModalOpen(false)}
        entityName={entityName}
        onConfirmDelete={confirmDelete}
      />
    </>
  );
};

export default VerifyIdentityModal;
