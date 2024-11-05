import SearchAndFilter from '@/components/search-and-filter';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Tournament Management Portal - Super Admin',
  description: 'Tournament Management Portal - Super Admin'
};

const Users = () => {
  return (
    <div className="h-screen w-full flex-grow ps-6 md:flex">
      <div className="flex-grow">
        <SearchAndFilter />
      </div>
    </div>
  );
};

export default Users;
