'use client';
import { X } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import toast from 'react-hot-toast';
import { useUpdateAdminUserProfile } from '@/react-query/hooks/adminUser/useEditAdminDetails';
import { CustomUser } from '@/auth.config';
import DiscardChangesModal from '../modal/discard-changes-modal';
import SaveChangesModal from '../modal/save-changes-modal';
import ButtonLoader from '../loaders/ButtonLoader';

interface InviteSuperAdminFormProps {
  onClose: () => void;
  userId: number | null;
}

const EditSuperAdminForm = ({ onClose, userId }: InviteSuperAdminFormProps) => {
  const [fullName, setFullName] = useState('');
  const [isInviteModalOpen, setInviteModalOpen] = useState(false);
  const [isDiscardModalOpen, setDiscardModalOpen] = useState(false);

  const { data: session } = useSession();

  const user = session?.user as CustomUser;
  const token = user?.token;

  const [firstName, lastName] = fullName.split(' ');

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
      toast.error('User ID is required.');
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
      toast.error('Failed to update user details');
    }

    if (isSuccess) {
      toast.success('Update user profile successfully');
      onClose();
    }
  }, [isError, isSuccess]);

  return (
    <div className="p-5 md:w-2/5">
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
          <button
            type="button"
            className="rounded-md bg-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-400"
            onClick={handleDiscardModal}
            disabled={isPending}
          >
            Discard
          </button>
          <button
            type="submit"
            className="bg-red-600 hover:bg-red-700 rounded-md px-4 py-2 text-white"
            disabled={isPending}
          >
            {isPending ? <ButtonLoader /> : 'Save'}
          </button>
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
    </div>
  );
};

export default EditSuperAdminForm;
