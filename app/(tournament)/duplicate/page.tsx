import { CreateDuplicateCategory } from '@/components/forms/duplicate-category-stepper/create-duplicate-category';
import Header from '@/components/layout/header';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Duplicate Tournament ',
  description: 'Duplicate Tournament - Super Admin'
};

const DuplicateTournament = () => {
  return (
    <div className="min-h-screen p-4 md:p-8 ">
      <div className="min-w-screen mx-auto flex min-h-screen flex-col  gap-y-7 overflow-hidden rounded-xl bg-white/50 p-4 backdrop-blur-md  md:p-8">
        <Header pageTitle={'Tournament Management Portal'} />
        <CreateDuplicateCategory />
      </div>
    </div>
  );
};

export default DuplicateTournament;
