'use client';
import CreateRoleCategoryForm from '@/components/forms/create-role-category-form';
import RoleCategoryDetails from '@/components/role-category-details';
import RoleCategoryTable from '@/components/tables/role-categories-table';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function RoleCategory() {
  const router = useRouter();
  const [activeModal, setActiveModal] = useState<'create' | 'details' | null>(
    null
  );

  const handleModalOpen = (modalType: 'create' | 'details') => {
    setActiveModal(modalType);
  };

  const handleModalClose = () => {
    setActiveModal(null);
  };

  const handleEditClick = (categoryId: string) => {
    router.push(`/dashboard/edit-role-category?id=${categoryId}`);
  };

  return (
    <div className="w-full flex-grow ps-6 md:flex">
      <div className="flex-grow">
        <RoleCategoryTable
          onCreateClick={() => handleModalOpen('create')}
          onEditClick={handleEditClick}
          onRoleClick={() => handleModalOpen('details')}
        />
      </div>
      {activeModal === 'create' && (
        <CreateRoleCategoryForm onClose={handleModalClose} />
      )}

      {/* {activeModal === 'details' && (
        <RoleCategoryDetails
          onClose={handleModalClose}
          onEditClick={() => router.push('/dashboard/edit-role-category')}
        />
      )} */}
    </div>
  );
}
