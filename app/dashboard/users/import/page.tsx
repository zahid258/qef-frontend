'use client';
import ImportUsers from '@/components/import-user';
import { useRouter } from 'next/navigation';

const ImportUsersPage = () => {
  const router = useRouter();

  const handleBack = () => {
    router.back();
  };

  return (
    <div className="h-full w-full">
      <ImportUsers onBack={handleBack} />
    </div>
  );
};

export default ImportUsersPage;
