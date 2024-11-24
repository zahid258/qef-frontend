import { Metadata } from 'next';
import { CreateDuplicateCategory } from '@/components/forms/duplicate-category-stepper/create-duplicate-category';
import BaseLayout from '@/components/layout/BaseLayout';

export const metadata: Metadata = {
  title: 'Duplicate Tournament ',
  description: 'Duplicate Tournament - Super Admin'
};

const DuplicateTournament = () => {
  return (
    <BaseLayout title="Tournament Management Portal">
      <CreateDuplicateCategory />
    </BaseLayout>
  );
};

export default DuplicateTournament;
