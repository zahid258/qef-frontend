'use client';
import Banner from '@/components/banner';
import EditSuperAdminForm from '@/components/forms/edit-super-admin-form';
import InviteSuperAdminForm from '@/components/forms/invite-super-admin-form';
import Header from '@/components/layout/header';
import SuperAdminDetails from '@/components/super-admin-details';
import SuperAdminTable from '@/components/tables/super-admin-tables';
import { useState } from 'react';

const SuperAdmin = () => {
  const [activeModal, setActiveModal] = useState<
    'invite' | 'edit' | 'details' | null
  >(null);

  const handleModalOpen = (modalType: 'invite' | 'edit' | 'details') => {
    setActiveModal(modalType);
  };

  const handleModalClose = () => {
    setActiveModal(null);
  };

  return (
    <div className="relative min-h-screen p-4 md:p-8">
      <Banner />
      <div className="rounded-xl bg-white/50 p-5 backdrop-blur-md md:p-10">
        <Header pageTitle={'Super Admin Management'} />
        <div className="md:flex">
          <div className="flex-grow">
            <SuperAdminTable
              onInviteClick={() => handleModalOpen('invite')}
              onEditClick={() => handleModalOpen('edit')}
              onSuperAdminClick={() => handleModalOpen('details')}
            />
          </div>
          {activeModal === 'invite' && (
            <InviteSuperAdminForm onClose={handleModalClose} />
          )}
          {activeModal === 'edit' && (
            <EditSuperAdminForm onClose={handleModalClose} />
          )}
          {activeModal === 'details' && (
            <SuperAdminDetails
              onClose={handleModalClose}
              onEditClick={() => handleModalOpen('edit')}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default SuperAdmin;
