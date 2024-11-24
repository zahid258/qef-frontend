import { Metadata } from 'next';
import ForgotPasswordStepper from '@/components/forms/forgot-password-stepper';
import AuthLayout from '@/components/layout/AuthLayout';

export const metadata: Metadata = {
  title: 'Forgot Password - QEF',
  description: 'Forgot Password'
};

export default function ForgotPassword() {
  return (
    <AuthLayout>
      <ForgotPasswordStepper />
    </AuthLayout>
  );
}
