import Banner from '@/components/banner';
import UserSignupForm from '@/components/forms/user-signup-form';
import CopyrightFooter from '@/components/layout/copyright-footer';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Signup - QEF',
  description: 'Create a new account'
};

export default function Signup() {
  return (
    <div className="flex w-full flex-col items-center justify-center p-4 lg:h-screen">
      {/* Background Image Banner */}
      <Banner />

      {/* User Signin Form */}
      <UserSignupForm />

      {/* Footer */}
      <CopyrightFooter />
    </div>
  );
}
