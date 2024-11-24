import { Metadata } from 'next';
import TabsAndSearch from '@/components/tabs-and-search';
import BaseLayout from '@/components/layout/BaseLayout';

export const metadata: Metadata = {
  title: 'Tournament Management Portal - Super Admin',
  description: 'Tournament Management Portal - Super Admin'
};

const TournamentPortal = () => {
  return (
    <BaseLayout title="Tournament Management Portal" className="block">
      <TabsAndSearch />
    </BaseLayout>
  );
};

export default TournamentPortal;
