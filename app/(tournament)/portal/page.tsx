import Banner from '@/components/banner';
import TournamentPortalHeader from '@/components/layout/tournament-portal-header';
import TabsAndSearch from '@/components/tabs-and-search';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Tournament Management Portal - Super Admin',
  description: 'Tournament Management Portal - Super Admin'
};

const TournamentPortal = () => {
  return (
    <div className="h-screen p-8">
      <Banner />
      <div className="h-full rounded-xl bg-white/50 p-10 backdrop-blur-md">
        <TournamentPortalHeader />
        <TabsAndSearch />
      </div>
    </div>
  );
};

export default TournamentPortal;
