import Banner from '@/components/banner';
import ForgotPasswordStepper from '@/components/forms/forgot-password-stepper';
import CopyrightFooter from '@/components/layout/copyright-footer';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Forgot Password - QEF',
  description: 'Forgot Password'
};

export default function ForgotPassword() {
  return (
    <div className="relative flex h-screen w-full items-center justify-center">
      {/* Background Image Banner */}
      <Banner />

      {/* Render the client component */}
      <ForgotPasswordStepper />

      {/* Footer */}
      <CopyrightFooter />
    </div>
  );
}
