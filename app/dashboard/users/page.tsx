import { Metadata } from 'next';
import SearchAndFilter from '@/components/search-and-filter';

export const metadata: Metadata = {
  title: 'Tournament Management Portal - Super Admin',
  description: 'Tournament Management Portal - Super Admin'
};

const Users = () => {
  return <SearchAndFilter />;
};

export default Users;
