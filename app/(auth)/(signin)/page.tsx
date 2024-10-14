import Banner from '@/components/banner';
import UserAuthForm from '@/components/forms/user-auth-form';
import CopyrightFooter from '@/components/layout/copyright-footer';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Signin - QEF',
  description: 'Login to your account'
};

export default function Signin() {
  return (
    <div className="relative flex h-screen w-full flex-col items-center justify-center p-3">
      {/* Background Image Banner */}
      <Banner />

      {/* User Signin Form */}
      <UserAuthForm />

      {/* Footer */}
      <CopyrightFooter />
    </div>
  );
}
