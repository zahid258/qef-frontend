'use client';
import AdminDetails from '@/components/admin-details';
import InviteAdminForm from '@/components/forms/invite-admin-form';
import AdminTable from '@/components/tables/admin-table';
import { useState } from 'react';
import { IAdminUser } from '@/interface/admin/getAllAdmins';

export default function Admin() {
  const [activeModal, setActiveModal] = useState<'invite' | 'details' | null>(
    null
  );
  const [selectedAdmin, setSelectedAdmin] = useState<IAdminUser | null>(null);

  const handleModalOpen = (
    modalType: 'invite' | 'details',
    admin?: IAdminUser
  ) => {
    setActiveModal(modalType);
    if (modalType === 'details' && admin) {
      setSelectedAdmin(admin);
    }
  };

  const handleModalClose = () => {
    setActiveModal(null);
    setSelectedAdmin(null);
  };

  return (
    <div className="w-full flex-grow ps-6 md:flex">
      <div className="flex-grow">
        <AdminTable
          onInviteClick={() => handleModalOpen('invite')}
          onDetailClick={(admin) => handleModalOpen('details', admin)}
          onEditClick={() => handleModalOpen('details')}
        />
      </div>

      {activeModal === 'invite' && (
        <InviteAdminForm onClose={handleModalClose} />
      )}

      {activeModal === 'details' && selectedAdmin && (
        <AdminDetails admin={selectedAdmin} onClose={handleModalClose} />
      )}
    </div>
  );
}
