'use client';
import { X } from 'lucide-react';
import { useSession } from 'next-auth/react';
import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useInviteNewAdmin } from '@/react-query/hooks/adminUser/useInviteNewAdmin';
import { CustomUser } from '@/auth.config';
import { validateEmail } from '@/utils/validateEmail';
import ButtonLoader from '../loaders/ButtonLoader';
import DiscardInviteModal from '../modal/discard-invite-modal';
import InviteSuperAdminModal from '../modal/invite-super-admin-modal';
import { Button } from '../ui/button';

interface InviteSuperAdminFormProps {
  onClose: () => void;
}

const InviteSuperAdminForm = ({ onClose }: InviteSuperAdminFormProps) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [isInviteModalOpen, setInviteModalOpen] = useState(false);
  const [isDiscardModalOpen, setDiscardModalOpen] = useState(false);

  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const token = user?.token;

  const {
    mutate: inviteAdmin,
    isPending,
    isError,
    isSuccess,
    error
  } = useInviteNewAdmin();

  const handleSendInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName?.trim()) {
      toast.error('Full Name is required');
      return;
    }
    if (!validateEmail(email)) {
      return;
    }
    setInviteModalOpen(true);
  };

  const handleDiscard = (e: any) => {
    e.preventDefault();
    setFullName('');
    setEmail('');
  };
  useEffect(() => {
    if (isSuccess) {
      toast.success('Invite sent successfully');
      setFullName('');
      setEmail('');
      onClose();
      setInviteModalOpen(false);
    }

    if (isError) {
      const newError: any = error;
      if (newError?.status == 409 && newError?.response?.data?.message) {
        toast.error(`${newError?.response?.data?.message}`);
      } else {
        toast.error('Failed to send invite. Please try again.');
      }
    }
  }, [isSuccess, isError, onClose]);

  const handleDiscardField = () => {
    setFullName('');
    setEmail('');
    setDiscardModalOpen(false);
    onClose();
  };
  return (
    <div className="p-5 md:w-2/5">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-normal text-black">
          Invite New Super Admin
        </h2>
        <button className="focus:outline-none" onClick={onClose}>
          <X className="text-black" />
        </button>
      </div>

      <p className="mb-5 text-gray-600">
        Super Admins have full control over the system, including the ability to
        manage all existing accounts, invite new users, and remove or edit
        users.
      </p>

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
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Email Address
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="fluscott0@qef.com"
            className="mt-1 block w-full rounded-md border-gray-300 bg-white p-2 text-black shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
          />
        </div>

        <div className="flex items-center justify-end space-x-5">
          <Button variant="faded" onClick={handleDiscard}>
            Discard
          </Button>
          <Button type="submit" disabled={isPending}>
            {isPending ? <ButtonLoader /> : 'Send Invite'}
          </Button>
        </div>
      </form>

      {/* Invite Super Admin Modal */}
      <InviteSuperAdminModal
        isModalOpen={isInviteModalOpen}
        closeModal={() => setInviteModalOpen(false)}
        onInvite={() => inviteAdmin({ token, fullName, email })}
      />

      {/* Discard Invite Modal */}
      <DiscardInviteModal
        handleDiscard={handleDiscardField}
        isModalOpen={isDiscardModalOpen}
        closeModal={() => setDiscardModalOpen(false)}
      />
    </div>
  );
};

export default InviteSuperAdminForm;
