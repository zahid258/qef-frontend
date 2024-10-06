import Banner from '@/components/banner';
import CreateTournamentForm from '@/components/forms/create-tournament-form';
import TournamentPortalHeader from '@/components/layout/tournament-portal-header';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Create new tournament - Super Admin',
  description: 'Tournament Management Portal - Super Admin'
};

const CreateTournament = () => {
  return (
    <div className="h-screen overflow-scroll p-8">
      <Banner />
      <div className="flex flex-col rounded-xl bg-white/50 p-10 backdrop-blur-md">
        <TournamentPortalHeader />
        <CreateTournamentForm />
      </div>
    </div>
  );
};

export default CreateTournament;
