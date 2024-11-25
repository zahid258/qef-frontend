'use client';
import { useRouter } from 'next/navigation';
import RoleCategoryTable from '@/components/tables/role-categories-table';

export default function RoleCategory() {
  const router = useRouter();

  const handleEditClick = (categoryId: string) => {
    router.push(`/dashboard/edit-role-category?id=${categoryId}`);
  };

  return (
    <div className="w-full flex-grow md:flex">
      <div className="flex-grow">
        <RoleCategoryTable
          onCreateClick={() => router.push('/dashboard/create-role-category')}
          onEditClick={handleEditClick}
          onRoleClick={() => router.push('/')} //TODO: remove the prop later on
        />
      </div>
    </div>
  );
}
