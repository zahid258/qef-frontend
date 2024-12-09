'use client';
import { useState } from 'react';
import SupervisorDetails from '@/components/supervisor-details';
import SupervisorManagmentTable from '@/components/tables/supervisor-managment-table';
import { IAdminUser } from '@/interface/admin/getAllAdmins';

type ModalType = 'details' | null;

export default function Admin() {
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [selectedSupervisor, setSelectedSupervisor] =
    useState<IAdminUser | null>(null);

  const openModal = (modalType: ModalType, admin?: IAdminUser) => {
    setActiveModal(modalType);
    setSelectedSupervisor(admin || null);
  };

  const closeModal = () => {
    setActiveModal(null);
    setSelectedSupervisor(null);
  };

  const isRightSideOpen = activeModal === 'details' && selectedSupervisor;

  return (
    <div className="grid w-full grid-cols-12 gap-x-4">
      <div
        className={`${
          isRightSideOpen ? 'col-span-12 lg:col-span-8' : 'col-span-12'
        }`}
      >
        <SupervisorManagmentTable
          onDetailClick={(admin) => openModal('details', admin)}
          selectedSupervisor={selectedSupervisor}
        />
      </div>

      <div className="col-span-12  lg:col-span-4">
        {activeModal === 'details' && selectedSupervisor && (
          <SupervisorDetails
            supervisor={selectedSupervisor}
            onClose={closeModal}
          />
        )}
      </div>
    </div>
  );
}
