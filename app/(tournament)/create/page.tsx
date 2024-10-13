import Banner from '@/components/banner';
import CreateTournamentForm from '@/components/forms/create-tournament-form';
import Header from '@/components/layout/header';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Create new tournament - Super Admin',
  description: 'Tournament Management Portal - Super Admin'
};

const CreateTournament = () => {
  return (
    <div className="relative min-h-screen p-4 md:p-8">
      <Banner />
      <div className="flex flex-col rounded-xl bg-white/50 p-4 backdrop-blur-md md:p-8">
        <Header pageTitle={'Tournament Management Portal'} />
        <CreateTournamentForm />
      </div>
    </div>
  );
};

export default CreateTournament;
