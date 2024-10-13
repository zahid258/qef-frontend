'use client';
import { X } from 'lucide-react';
import React, { useState } from 'react';
import InviteSuperAdminModal from '../modal/invite-super-admin-modal';
import DiscardInviteModal from '../modal/discard-invite-modal';

interface InviteSuperAdminFormProps {
  onClose: () => void;
}

const InviteSuperAdminForm = ({ onClose }: InviteSuperAdminFormProps) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [isInviteModalOpen, setInviteModalOpen] = useState(false);
  const [isDiscardModalOpen, setDiscardModalOpen] = useState(false);

  const handleSendInvite = (e: React.FormEvent) => {
    e.preventDefault();
    setInviteModalOpen(true);
  };

  const handleDiscard = () => {
    setDiscardModalOpen(true);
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
          <button
            type="button"
            className="rounded-md bg-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-400"
            onClick={handleDiscard}
          >
            Discard
          </button>
          <button
            type="submit"
            className="rounded-md bg-red-600 px-4 py-2 text-white hover:bg-red-700"
          >
            Send Invite
          </button>
        </div>
      </form>

      {/* Invite Super Admin Modal */}
      <InviteSuperAdminModal
        isModalOpen={isInviteModalOpen}
        closeModal={() => setInviteModalOpen(false)}
      />

      {/* Discard Invite Modal */}
      <DiscardInviteModal
        isModalOpen={isDiscardModalOpen}
        closeModal={() => setDiscardModalOpen(false)}
      />
    </div>
  );
};

export default InviteSuperAdminForm;
