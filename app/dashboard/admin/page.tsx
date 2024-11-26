'use client';
import { useState } from 'react';
import AdminDetails from '@/components/admin-details';
import EditAdminForm from '@/components/forms/edit-admin-form';
import InviteAdminForm from '@/components/forms/invite-admin-form';
import AdminTable from '@/components/tables/admin-table';
import { IAdminUser } from '@/interface/admin/getAllAdmins';

type ModalType = 'invite' | 'details' | 'edit' | null;

export default function Admin() {
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [selectedAdmin, setSelectedAdmin] = useState<IAdminUser | null>(null);

  const openModal = (modalType: ModalType, admin?: IAdminUser) => {
    setActiveModal(modalType);
    console.log(admin);
    setSelectedAdmin(admin || null);
  };

  const closeModal = () => {
    setActiveModal(null);
    setSelectedAdmin(null);
  };

  const isRightSideOpen =
    activeModal === 'invite' ||
    (activeModal === 'details' && selectedAdmin) ||
    (activeModal === 'edit' && selectedAdmin);

  return (
    <div className="grid w-full grid-cols-12 gap-x-4">
      <div
        className={`${
          isRightSideOpen ? 'col-span-12 lg:col-span-8' : 'col-span-12'
        }`}
      >
        <AdminTable
          onInviteClick={() => openModal('invite')}
          onDetailClick={(admin) => openModal('details', admin)}
          selectedAdmin={selectedAdmin}
          onEditClick={(admin) => openModal('edit', admin)}
        />
      </div>

      <div className="col-span-12 mt-10 lg:col-span-4">
        {activeModal === 'invite' && <InviteAdminForm onClose={closeModal} />}

        {activeModal === 'details' && selectedAdmin && (
          <AdminDetails
            admin={selectedAdmin}
            onClose={closeModal}
            onEditClick={() => openModal('edit', selectedAdmin)}
          />
        )}

        {activeModal === 'edit' && selectedAdmin && (
          <EditAdminForm admin={selectedAdmin} onClose={closeModal} />
        )}
      </div>
    </div>
  );
}
