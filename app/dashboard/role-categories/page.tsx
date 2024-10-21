'use client';
import CreateRoleCategoryForm from '@/components/forms/create-role-category-form';
import EditRoleCategoryForm from '@/components/forms/edit-role-category-form';
import RoleCategoryTable from '@/components/tables/role-categories-table';
import { useState } from 'react';

export default function RoleCategory() {
  const [activeModal, setActiveModal] = useState<'create' | 'edit' | null>(
    null
  );

  const handleModalOpen = (modalType: 'create' | 'edit') => {
    setActiveModal(modalType);
  };

  const handleModalClose = () => {
    setActiveModal(null);
  };

  return (
    <div className="w-full flex-grow ps-6 md:flex">
      <div className="flex-grow">
        <RoleCategoryTable
          onCreateClick={() => handleModalOpen('create')}
          onEditClick={() => handleModalOpen('edit')}
        />
      </div>
      {activeModal === 'create' && (
        <CreateRoleCategoryForm onClose={handleModalClose} />
      )}
      {activeModal === 'edit' && (
        <EditRoleCategoryForm onClose={handleModalClose} />
      )}
    </div>
  );
}
