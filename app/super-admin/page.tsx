'use client';
import Banner from '@/components/banner';
import EditSuperAdminForm from '@/components/forms/edit-super-admin-form';
import InviteSuperAdminForm from '@/components/forms/invite-super-admin-form';
import Header from '@/components/layout/header';
import SuperAdminTable from '@/components/tables/super-admin-tables';
import { useState } from 'react';

const SuperAdmin = () => {
  const [showInviteForm, setShowInviteForm] = useState(false);
  const [showEditSuperAdminForm, setShowEditSuperAdminForm] = useState(false);

  const handleSuperAdminEditClick = () => {
    setShowEditSuperAdminForm(true);
  };

  const handleSuperAdminCloseClick = () => {
    setShowEditSuperAdminForm(false);
  };

  const handleInviteClick = () => {
    setShowInviteForm(true);
  };

  const handleCloseInviteForm = () => {
    setShowInviteForm(false);
  };

  return (
    <div className="h-screen p-8">
      <Banner />
      <div className="h-full rounded-xl bg-white/50 p-10 backdrop-blur-md">
        <Header pageTitle={'Super Admin Management'} />
        <div className="flex">
          <div className="flex-grow">
            <SuperAdminTable
              onInviteClick={handleInviteClick}
              onEditClick={handleSuperAdminEditClick}
            />
          </div>
          {showInviteForm && (
            <InviteSuperAdminForm onClose={handleCloseInviteForm} />
          )}
          {showEditSuperAdminForm && (
            <EditSuperAdminForm onClose={handleSuperAdminCloseClick} />
          )}
        </div>
      </div>
    </div>
  );
};

export default SuperAdmin;
