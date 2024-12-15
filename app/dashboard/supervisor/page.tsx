'use client';
import { useState } from 'react';
import SupervisorDetails from '@/components/supervisor-details';
import SupervisorManagmentTable from '@/components/tables/supervisor-managment-table';

type ModalType = 'details' | null;

export default function Admin() {
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [selectedSupervisor, setSelectedSupervisor] =
    useState<any | null>(null);

  const openModal = (modalType: ModalType, supervisor?: any ) => {
    setActiveModal(modalType);
    setSelectedSupervisor(supervisor || null);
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
          onDetailClick={(supervisor) => openModal('details', supervisor)}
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
