'use client';
import Banner from '@/components/banner';
import InviteSuperAdminForm from '@/components/forms/invite-super-admin-form';
import Header from '@/components/layout/header';
import SuperAdminTable from '@/components/tables/super-admin-tables';
import { useState } from 'react';

const SuperAdmin = () => {
  const [showInviteForm, setShowInviteForm] = useState(false);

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
            <SuperAdminTable onInviteClick={handleInviteClick} />
          </div>
          {showInviteForm && (
            <InviteSuperAdminForm onClose={handleCloseInviteForm} />
          )}
        </div>
      </div>
    </div>
  );
};

export default SuperAdmin;
