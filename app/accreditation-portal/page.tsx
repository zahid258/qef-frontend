'use client';
import AccreditationStatus from '@/components/accreditation-status';
import Banner from '@/components/banner';
import Header from '@/components/layout/header';
import AccreditationTable from '@/components/tables/accreditation-table';
import { useState } from 'react';

const AccreditationPortal = () => {
  const [activeModal, setActiveModal] = useState<'status' | null>(null);

  const handleModalOpen = (modalType: 'status') => {
    setActiveModal(modalType);
  };

  const handleModalClose = () => {
    setActiveModal(null);
  };

  return (
    <div className="relative min-h-screen p-4 md:p-8">
      <Banner />
      <div className="rounded-xl bg-white/50 p-5 backdrop-blur-md md:p-10">
        <Header pageTitle={'QEF Accreditation Portal'} />
        <div className="md:flex">
          <div className="flex-grow">
            <AccreditationTable
              onStatusClick={() => handleModalOpen('status')}
            />
          </div>
          {activeModal === 'status' && (
            <AccreditationStatus onClose={handleModalClose} />
          )}
        </div>
      </div>
    </div>
  );
};

export default AccreditationPortal;
