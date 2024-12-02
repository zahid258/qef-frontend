import CreateTournamentForm from '@/components/forms/create-tournament-form';
import BaseLayout from '@/components/layout/BaseLayout';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Create new tournament - Super Admin',
  description: 'Tournament Management Portal - Super Admin'
};

const CreateTournament = () => {
  return (
    <BaseLayout title="Tournament Management Portal">
      <CreateTournamentForm />
    </BaseLayout>
  );
};

export default CreateTournament;
