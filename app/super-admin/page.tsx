'use client';
import { useState } from 'react';
import EditSuperAdminForm from '@/components/forms/edit-super-admin-form';
import InviteSuperAdminForm from '@/components/forms/invite-super-admin-form';
import SuperAdminDetails from '@/components/super-admin-details';
import SuperAdminTable from '@/components/tables/super-admin-tables';
import BaseLayout from '@/components/layout/BaseLayout';

const SuperAdmin = () => {
  const [activeModal, setActiveModal] = useState<
    'invite' | 'edit' | 'details' | null
  >(null);
  const [editingUserId, setEditingUserId] = useState<number | null>(null);

  const handleModalOpen = (
    modalType: 'invite' | 'edit' | 'details',
    userId?: number
  ) => {
    setActiveModal(modalType);

    if (modalType === 'edit' && userId) {
      setEditingUserId(userId);
    }
  };

  const handleModalClose = () => {
    setActiveModal(null);
    setEditingUserId(null);
  };

  return (
    <BaseLayout title="Super Admin Management">
      <div className="flex-grow">
        <SuperAdminTable
          onInviteClick={() => handleModalOpen('invite')}
          onEditClick={(userId) => handleModalOpen('edit', userId)}
          onSuperAdminClick={() => handleModalOpen('details')}
        />
      </div>
      {activeModal === 'invite' && (
        <InviteSuperAdminForm onClose={handleModalClose} />
      )}
      {activeModal === 'edit' && (
        <EditSuperAdminForm onClose={handleModalClose} userId={editingUserId} />
      )}
      {activeModal === 'details' && (
        <SuperAdminDetails
          onClose={handleModalClose}
          onEditClick={() => handleModalOpen('edit')}
        />
      )}
    </BaseLayout>
  );
};

export default SuperAdmin;
