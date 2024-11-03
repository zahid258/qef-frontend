'use client';
import AdminDetails from '@/components/admin-details';
import EditAdminForm from '@/components/forms/edit-admin-form';
import InviteAdminForm from '@/components/forms/invite-admin-form';
import AdminTable from '@/components/tables/admin-table';
import { useState } from 'react';

export default function Admin() {
  const [activeModal, setActiveModal] = useState<
    'invite' | 'details' | 'edit' | null
  >(null);
  const [editingUserId, setEditingUserId] = useState<number | null>(null);

  const handleModalOpen = (
    modalType: 'invite' | 'details' | 'edit',
    userId?: number
  ) => {
    setActiveModal(modalType);
    if ((modalType === 'details' || modalType === 'edit') && userId) {
      setEditingUserId(userId);
    }
  };

  const handleModalClose = () => {
    setActiveModal(null);
    setEditingUserId(null);
  };

  return (
    <div className="w-full flex-grow ps-6 md:flex">
      <div className="flex-grow">
        <AdminTable
          onInviteClick={() => handleModalOpen('invite')}
          onDetailClick={(userId) => handleModalOpen('details', userId)}
          onEditClick={(userId) => handleModalOpen('edit', userId)}
        />
      </div>

      {activeModal === 'invite' && (
        <InviteAdminForm onClose={handleModalClose} />
      )}

      {activeModal === 'details' && editingUserId !== null && (
        <AdminDetails
          onClose={handleModalClose}
          onEditClick={() => handleModalOpen('edit')}
          userId={editingUserId}
        />
      )}

      {activeModal === 'edit' && editingUserId !== null && (
        <EditAdminForm userId={editingUserId} onClose={handleModalClose} />
      )}
    </div>
  );
}
