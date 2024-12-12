import { Metadata } from 'next';
import FormExpired from '@/components/forms/form-expired';
import AuthLayout from '@/components/layout/AuthLayout';

export const metadata: Metadata = {
  title: 'Form Unavailable - QEF',
  description: 'Registration form is no longer available'
};

export default function RegistrationError() {
  return (
    <AuthLayout>
      <FormExpired />
    </AuthLayout>
  );
}