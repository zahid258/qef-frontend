import { Metadata } from 'next';
import Banner from '@/components/banner';
import RegistrationForm from '@/components/forms/registration-link-form';

export const metadata: Metadata = {
  title: 'Signin - QEF',
  description: 'Login to your account'
};

export default function Registeration() {
  return (
    <div className="relative flex h-screen w-full flex-col items-center justify-center p-3">
      {/* Background Image Banner */}
      <Banner />

      {/* Registration Form */}
      <RegistrationForm />
    </div>
  );
}
