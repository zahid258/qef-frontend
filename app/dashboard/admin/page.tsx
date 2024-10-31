'use client';
import AdminDetails from '@/components/admin-details';
import InviteAdminForm from '@/components/forms/invite-admin-form';
import AdminTable from '@/components/tables/admin-table';
import { useState } from 'react';

export default function Admin() {
  const [activeModal, setActiveModal] = useState<'invite' | 'details' | null>(
    null
  );

  const handleModalOpen = (modalType: 'invite' | 'details') => {
    setActiveModal(modalType);
  };

  const handleModalClose = () => {
    setActiveModal(null);
  };

  return (
    <div className="w-full flex-grow ps-6 md:flex">
      <div className="flex-grow">
        <AdminTable
          onInviteClick={() => handleModalOpen('invite')}
          onDetailClick={() => handleModalOpen('details')}
          onEditClick={() => handleModalOpen('details')}
        />
      </div>

      {activeModal === 'invite' && (
        <InviteAdminForm onClose={handleModalClose} />
      )}

      {activeModal === 'details' && <AdminDetails onClose={handleModalClose} />}
    </div>
  );
}
