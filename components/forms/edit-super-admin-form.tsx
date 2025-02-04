'use client';
import { X } from 'lucide-react';
import { useSession } from 'next-auth/react';
import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useUpdateAdminUserProfile } from '@/react-query/hooks/adminUser/useEditAdminDetails';
import { CustomUser } from '@/auth.config';
import ButtonLoader from '../loaders/ButtonLoader';
import DiscardChangesModal from '../modal/discard-changes-modal';
import SaveChangesModal from '../modal/save-changes-modal';
import { Button } from '../ui/button';

interface InviteSuperAdminFormProps {
  onClose: () => void;
  userId: number | null;
  editingUser: any;
}

const EditSuperAdminForm = ({
  onClose,
  userId,
  editingUser
}: InviteSuperAdminFormProps) => {
  const [fullName, setFullName] = useState(
    `${editingUser.first_name} ${editingUser.last_name}`
  );
  const [isInviteModalOpen, setInviteModalOpen] = useState(false);
  const [isDiscardModalOpen, setDiscardModalOpen] = useState(false);

  const { data: session } = useSession();

  const user = session?.user as CustomUser;
  const token = user?.token;

  const getFirstAndLastName = (
    fullName: string
  ): { firstName: string; lastName: string } => {
    const nameParts = fullName.trim().split(/\s+/);
    return {
      firstName: nameParts[0] || '',
      lastName: nameParts.slice(1).join(' ') || ''
    };
  };

  // Extract first and last name
  const { firstName, lastName } = getFirstAndLastName(fullName);

  const {
    mutate: updateAdminUserProfile,
    isPending,
    isError,
    isSuccess
  } = useUpdateAdminUserProfile({ token });

  const handleSave = () => {
    if (userId) {
      updateAdminUserProfile({
        userId,
        first_name: firstName,
        last_name: lastName
      });

      setInviteModalOpen(false);
    } else {
      toast.error('Individual ID is required.');
    }
  };

  const handleSendInvite = (e: React.FormEvent) => {
    e.preventDefault();
    setInviteModalOpen(true);
  };

  const handleDiscardModal = () => {
    setDiscardModalOpen(true);
  };

  const handleDiscard = () => {
    setFullName('');
    setDiscardModalOpen(false);
  };

  useEffect(() => {
    if (isError) {
      toast.error('Failed to update individual details');
    }

    if (isSuccess) {
      toast.success('Update individual profile successfully');
      onClose();
    }
  }, [isError, isSuccess]);

  return (
    <>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-normal text-black">Edit Super Admin</h2>
        <button className="focus:outline-none" onClick={onClose}>
          <X className="text-black" />
        </button>
      </div>

      <form onSubmit={handleSendInvite} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Full Name
          </label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Frederigo Luscott"
            className="mt-1 block w-full rounded-md border-gray-300 bg-white p-2 text-black shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
          />
        </div>

        <div className="flex items-center justify-end space-x-5">
          <Button
            variant="faded"
            onClick={handleDiscardModal}
            disabled={isPending}
          >
            Discard
          </Button>
          <Button type="submit" disabled={isPending}>
            {isPending ? <ButtonLoader /> : 'Save'}
          </Button>
        </div>
      </form>

      {/* Invite Super Admin Modal */}
      <SaveChangesModal
        isModalOpen={isInviteModalOpen}
        closeModal={() => setInviteModalOpen(false)}
        handleSave={handleSave}
        entityName="Super Admin"
      />

      {/* Discard Invite Modal */}
      <DiscardChangesModal
        handleDiscard={handleDiscard}
        isModalOpen={isDiscardModalOpen}
        closeModal={() => setDiscardModalOpen(false)}
        entityName="Super Admin"
      />
    </>
  );
};

export default EditSuperAdminForm;
