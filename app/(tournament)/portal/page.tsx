import Banner from '@/components/banner';
import Header from '@/components/layout/header';
import TabsAndSearch from '@/components/tabs-and-search';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Tournament Management Portal - Super Admin',
  description: 'Tournament Management Portal - Super Admin'
};

const TournamentPortal = () => {
  return (
    <div className="min-h-screen p-4 md:p-8">
      <Banner />
      <div className="h-full rounded-xl bg-white/50 p-4 backdrop-blur-md md:p-8">
        <Header pageTitle={'Tournament Management Portal'} />
        <TabsAndSearch />
      </div>
    </div>
  );
};

export default TournamentPortal;
