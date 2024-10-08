import Banner from '@/components/banner';
import InviteSuperAdminForm from '@/components/forms/invite-super-admin-form';
import SuperAdminHeader from '@/components/layout/super-admin-header';
import SuperAdminTable from '@/components/tables/super-admin-tables';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Super Admin Management',
  description: 'Super Admin Management Portal'
};

const SuperAdmin = () => {
  return (
    <div className="h-screen p-8">
      <Banner />
      <div className="h-full rounded-xl bg-white/50 p-10 backdrop-blur-md">
        <SuperAdminHeader />
        <div className="flex">
          <SuperAdminTable />
          <InviteSuperAdminForm />
        </div>
      </div>
    </div>
  );
};

export default SuperAdmin;
