'use client';
import CreateAccessZoneForm from '@/components/forms/create-access-zone-form';
import EditAccessZoneForm from '@/components/forms/edit-access-zone-form';
import AccessZoneTable from '@/components/tables/access-zone-table';
import { useState } from 'react';

export default function AccessZone() {
  const [activeModal, setActiveModal] = useState<'create' | 'edit' | null>(
    null
  );
  const [selectedZone, setSelectedZone] = useState<any>(null);

  const handleModalOpen = (modalType: 'create' | 'edit', zone?: any) => {
    if (modalType === 'edit' && zone) {
      setSelectedZone(zone);
    }
    setActiveModal(modalType);
  };

  const handleModalClose = () => {
    setActiveModal(null);
    setSelectedZone(null);
  };

  return (
    <div className="w-full flex-grow ps-6 md:flex">
      <div className="flex-grow">
        <AccessZoneTable
          onCreateClick={() => handleModalOpen('create')}
          onEditClick={(zone) => handleModalOpen('edit', zone)}
        />
      </div>

      {activeModal === 'create' && (
        <CreateAccessZoneForm onClose={handleModalClose} />
      )}
      {activeModal === 'edit' && (
        <EditAccessZoneForm onClose={handleModalClose} zone={selectedZone} />
      )}
    </div>
  );
}
