import { Metadata } from 'next';
import UserRequestSearchAndFilter from '@/components/user-request-search-and-filter';

export const metadata: Metadata = {
  title: 'Tournament Management Portal - Super Admin',
  description: 'Tournament Management Portal - Super Admin'
};

const UserRequests = () => {
  return (
    <div className="h-screen w-full flex-grow md:flex">
      <div className="flex-grow">
        <UserRequestSearchAndFilter />
      </div>
    </div>
  );
};

export default UserRequests;
