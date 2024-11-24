'use client';
import { X } from 'lucide-react';
import { useSession } from 'next-auth/react';
import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { CustomUser } from '@/auth.config';
import { useInviteAdmin } from '@/react-query/hooks/admin/useInviteAdmin';
import { useGetRoleCategories } from '@/react-query/hooks/roleCategories/useAllRoleCategories';
import { useTournament } from '@/context/TournamentContext';
import ButtonLoader from '../loaders/ButtonLoader';
import InviteAdminModal from '../modal/invite-admin-modal';
import { Input } from '../ui/input';
import DiscardInviteModal from '../modal/discard-invite-modal';

interface InviteAdminFormProps {
  onClose: () => void;
}

const InviteAdminForm = ({ onClose }: InviteAdminFormProps) => {
  const [fullName, setFullName] = useState('Tiffany Dibbert');
  const [email, setEmail] = useState('tiffany_dibbert@gmail.com');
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

    // Check if email is empty
    if (!email.trim()) {
      toast.error('Email is required');
      return;
    }

    // Check for valid email format
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      toast.error('Please enter a valid email address');
      return;
    }

    setInviteModalOpen(true);
  };

  const handleDiscard = () => {
    setDiscardModalOpen(true);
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

  return (
    <div className="w-full px-5 pb-5 md:w-2/4">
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
            onChange={(e) => setEmail(e.target.value)}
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
          <button
            type="button"
            className="rounded-md bg-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-400"
            onClick={handleDiscard}
          >
            Discard
          </button>
          <button
            type="submit"
            className="bg-red-600 hover:bg-red-700 flex items-center rounded-md px-4 py-2 text-white"
            disabled={isPending}
          >
            {isPending ? <ButtonLoader /> : 'Send Invite'}
          </button>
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
        isModalOpen={isDiscardModalOpen}
        closeModal={() => setDiscardModalOpen(false)}
      />
    </div>
  );
};

export default InviteAdminForm;
