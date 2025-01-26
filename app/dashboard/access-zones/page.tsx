'use client';

import { useRef, useState } from 'react';
import CreateAccessZoneForm from '@/components/forms/create-access-zone-form';
import EditAccessZoneForm from '@/components/forms/edit-access-zone-form';
import AccessZoneTable from '@/components/tables/access-zone-table';

export default function AccessZone() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeModal, setActiveModal] = useState<'create' | 'edit' | null>(
    null
  );
  const [editingZoneId, setEditingZoneId] = useState<number | null>(null);
  const [selectedZone, setSelectedZone] = useState<any>(null);

  const scrollToElement = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleModalOpen = (modalType: 'create' | 'edit', zone?: any) => {
    scrollToElement();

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

  const isRightSideOpen = activeModal === 'create' || activeModal === 'edit';

  return (
    <div className="grid w-full grid-cols-3 gap-5">
      <div
        className={`${
          isRightSideOpen ? 'col-span-3 lg:col-span-2' : 'col-span-3'
        }`}
      >
        <AccessZoneTable
          editingZoneId={editingZoneId}
          onCreateClick={() => handleModalOpen('create')}
          onEditClick={(zone) => handleModalOpen('edit', zone)}
        />
      </div>

      {activeModal === 'create' && (
        <div className="col-span-3 lg:col-span-1">
          <div ref={scrollRef} className="lg:hidden" />
          <CreateAccessZoneForm onClose={handleModalClose} />
        </div>
      )}
      
      {activeModal === 'edit' && selectedZone && (
        <div className="col-span-3 lg:col-span-1">
          <div ref={scrollRef} className="lg:hidden" />
          <EditAccessZoneForm onClose={handleModalClose} zone={selectedZone} />
        </div>
      )}
    </div>
  );
}
