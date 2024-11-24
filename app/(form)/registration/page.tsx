import { Metadata } from 'next';
import RegistrationForm from '@/components/forms/registration-link-form';
import AuthLayout from '@/components/layout/AuthLayout';

export const metadata: Metadata = {
  title: 'Signin - QEF',
  description: 'Login to your account'
};

export default function Registeration() {
  return (
    <AuthLayout>
      <RegistrationForm />
    </AuthLayout>
  );
}
