'use client';
import { X } from 'lucide-react';
import { useSession } from 'next-auth/react';
import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { CustomUser } from '@/auth.config';
import { useTournament } from '@/context/TournamentContext';
import { useInviteAdmin } from '@/react-query/hooks/admin/useInviteAdmin';
import { useGetRoleCategories } from '@/react-query/hooks/roleCategories/useAllRoleCategories';
import ButtonLoader from '../loaders/ButtonLoader';
import DiscardInviteModal from '../modal/discard-invite-modal';
import InviteAdminModal from '../modal/invite-admin-modal';
import { Button } from '../ui/button';
import { Input } from '../ui/input';

interface InviteAdminFormProps {
  onClose: () => void;
}

const InviteAdminForm = ({ onClose }: InviteAdminFormProps) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [assignedRoles, setAssignedRoles] = useState<number[]>([]);
  const [isInviteModalOpen, setInviteModalOpen] = useState(false);
  const [isDiscardModalOpen, setDiscardModalOpen] = useState(false);

  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const token = user?.token;

  const { tournamentId } = useTournament();

  const { data: roleCategories } = useGetRoleCategories({
    token,
    tournamentId: String(tournamentId)
  });

  const {
    mutate: inviteAdmin,
    isPending,
    isError,
    isSuccess,
    error
  } = useInviteAdmin();

  useEffect(() => {
    if (roleCategories) {
      setAssignedRoles([]);
    }
  }, [roleCategories]);

  const handleSendInvite = (e: React.FormEvent) => {
    e.preventDefault();

    if (!fullName.trim()) {
      toast.error('Full Name is required');
      return;
    }

    // Check if email is empty
    if (!email?.trim()) {
      toast.error('Email is required');
      return;
    }

    // Check for valid email format
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const validCharacters = /^[a-z0-9._@]*$/;

    if (!emailPattern.test(email) || !validCharacters.test(email)) {
      toast.error('Please enter a valid email address');
      return;
    }

    if (assignedRoles.length === 0) {
      toast.error('Please select at least one role category.');
      return;
    }

    setInviteModalOpen(true);
  };

  const handleRoleToggle = (roleId: number) => {
    setAssignedRoles((prevRoles) => {
      if (prevRoles.includes(roleId)) {
        return prevRoles.filter((id) => id !== roleId);
      } else {
        return [...prevRoles, roleId];
      }
    });
  };

  useEffect(() => {
    if (isSuccess) {
      toast.success('Invite sent successfully');
      setFullName('');
      setEmail('');
      setAssignedRoles([]);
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

  const hanldeDiscard = () => {
    setFullName('');
    setEmail('');
    setAssignedRoles([]);
    setDiscardModalOpen(false);
    onClose();
  };
  const isDiscardDisabled =
    !fullName.trim() && !email.trim() && assignedRoles.length === 0;

  return (
    <>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-normal text-black">Invite New Admin</h2>
        <button className="focus:outline-none" onClick={onClose}>
          <X className="text-black" />
        </button>
      </div>

      <p className="mb-5 text-gray-600">
        Admins have limited control over the system, including the ability to
        manage all existing accounts, invite new users, and remove or edit
        users.
      </p>

      <form onSubmit={handleSendInvite} className="space-y-4">
        <div>
          <Input
            required
            label="Full Name"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Full Name"
            className="w-full rounded-md border-gray-300 bg-white text-black shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
          />
        </div>
        <div>
          <Input
            label="Email Address"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value.toLowerCase())}
            placeholder="Email Address"
            className="mt-1 w-full rounded-md border-gray-300 bg-white text-black shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
          />
        </div>
        <div className="rounded-lg bg-white p-4">
          <label className="block text-sm font-medium text-gray-700">
            Assigned Role Categories
          </label>
          <div className="mt-1 flex flex-col gap-2">
            {roleCategories?.data?.map((category) => (
              <div
                key={category.role_category_id}
                className="flex items-center"
              >
                <input
                  type="checkbox"
                  id={String(category.role_category_id)}
                  checked={assignedRoles.includes(category.role_category_id)}
                  onChange={() => handleRoleToggle(category.role_category_id)}
                  className="mr-2 h-4 w-4"
                />
                <label
                  htmlFor={String(category.role_category_id)}
                  className="text-sm text-gray-700"
                >
                  {category.eng_name}
                </label>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end space-x-4">
          <Button
            type="button"
            variant="faded"
            disabled={isDiscardDisabled}
            onClick={() => setDiscardModalOpen(true)}
          >
            Discard
          </Button>
          <Button
            type="submit"
            className="flex items-center rounded-md px-4 py-2"
            disabled={isPending}
          >
            {isPending ? <ButtonLoader /> : 'Send Invite'}
          </Button>
        </div>
      </form>

      {/* Invite Super Admin Modal */}
      <InviteAdminModal
        isModalOpen={isInviteModalOpen}
        closeModal={() => setInviteModalOpen(false)}
        onInvite={() => inviteAdmin({ token, fullName, email, assignedRoles })}
      />

      {/* Discard Invite Modal */}
      <DiscardInviteModal
        handleDiscard={hanldeDiscard}
        isModalOpen={isDiscardModalOpen}
        closeModal={() => setDiscardModalOpen(false)}
      />
    </>
  );
};

export default InviteAdminForm;
