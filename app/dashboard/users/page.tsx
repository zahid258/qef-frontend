import { Metadata } from 'next';
import DashboardUsers from '@/components/pages/users/DashboardUsers';

export const metadata: Metadata = {
  title: 'Tournament Management Portal - Super Admin',
  description: 'Tournament Management Portal - Super Admin'
};

const Users = () => {
  return <DashboardUsers />;
};

export default Users;
