'use client';

import { useState } from 'react';
import CreateAccessZoneForm from '@/components/forms/create-access-zone-form';
import EditAccessZoneForm from '@/components/forms/edit-access-zone-form';
import AccessZoneTable from '@/components/tables/access-zone-table';

export default function AccessZone() {
  const [activeModal, setActiveModal] = useState<'create' | 'edit' | null>(
    null
  );
  const [editingZoneId, setEditingZoneId] = useState<number | null>(null);
  const [selectedZone, setSelectedZone] = useState<any>(null);

  const handleModalOpen = (modalType: 'create' | 'edit', zone?: any) => {
    if (modalType === 'edit' && zone) {
      setSelectedZone(zone);
      setEditingZoneId(zone.zone_id); // Highlight the edited zone
    }
    setActiveModal(modalType);
  };

  const handleModalClose = () => {
    setActiveModal(null);
    setSelectedZone(null);
    setEditingZoneId(null); // Clear the highlight when modal closes
  };

  return (
    <div className="w-full flex-grow md:flex">
      <div className="flex-grow">
        <AccessZoneTable
          editingZoneId={editingZoneId}
          onCreateClick={() => handleModalOpen('create')}
          onEditClick={(zone) => handleModalOpen('edit', zone)}
        />
      </div>

      {activeModal === 'create' && (
        <CreateAccessZoneForm onClose={handleModalClose} />
      )}
      {activeModal === 'edit' && selectedZone && (
        <EditAccessZoneForm onClose={handleModalClose} zone={selectedZone} />
      )}
    </div>
  );
}
