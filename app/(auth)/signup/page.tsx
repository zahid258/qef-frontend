import { Metadata } from 'next';
import UserSignupForm from '@/components/forms/user-signup-form';
import AuthLayout from '@/components/layout/AuthLayout';

export const metadata: Metadata = {
  title: 'Signup - QEF',
  description: 'Create a new account'
};

export default function Signup() {
  return (
    <AuthLayout>
      <UserSignupForm />
    </AuthLayout>
  );
}
