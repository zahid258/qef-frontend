'use client';
import { useRef, useState } from 'react';
import EditSuperAdminForm from '@/components/forms/edit-super-admin-form';
import InviteSuperAdminForm from '@/components/forms/invite-super-admin-form';
import SuperAdminDetails from '@/components/super-admin-details';
import SuperAdminTable from '@/components/tables/super-admin-tables';
import BaseLayout from '@/components/layout/BaseLayout';

const SuperAdmin = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeModal, setActiveModal] = useState<
    'invite' | 'edit' | 'details' | null
  >(null);
  const [editingUserId, setEditingUserId] = useState<number | null>(null);
  const [editingUser, setEditingUser] = useState<any>();

  const handleModalOpen = (
    modalType: 'invite' | 'edit' | 'details',
    user?: any
  ) => {
    scrollToElement();
    setActiveModal(modalType);

    if (modalType === 'edit' && user) {
      setEditingUserId(user.user_id);
      setEditingUser(user);
    }
  };

  const handleModalClose = () => {
    setActiveModal(null);
    setEditingUserId(null);
    setEditingUser(null);
  };

  const scrollToElement = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const isRightSideOpen =
    activeModal === 'edit' ||
    activeModal === 'invite' ||
    activeModal === 'details';

  return (
    <BaseLayout title="Super Admin Management">
      <div className="grid w-full grid-cols-3 gap-x-4">
        <div
          className={`${
            isRightSideOpen ? 'col-span-3 lg:col-span-2' : 'col-span-3'
          }`}
        >
          <SuperAdminTable
            editingUserId={editingUserId}
            onInviteClick={() => handleModalOpen('invite')}
            onEditClick={(user) => handleModalOpen('edit', user)}
            onSuperAdminClick={() => handleModalOpen('details')}
          />
        </div>

        <div className="col-span-3 mt-10 lg:col-span-1">
          <div ref={scrollRef} className="lg:hidden" />
          {activeModal === 'invite' && (
            <InviteSuperAdminForm onClose={handleModalClose} />
          )}
          {activeModal === 'edit' && (
            <EditSuperAdminForm
              onClose={handleModalClose}
              userId={editingUserId}
              editingUser={editingUser}
            />
          )}
          {activeModal === 'details' && (
            <SuperAdminDetails
              onClose={handleModalClose}
              onEditClick={() => handleModalOpen('edit')}
            />
          )}
        </div>
      </div>
    </BaseLayout>
  );
};

export default SuperAdmin;
