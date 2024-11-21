// components/forms/forgot-password-stepper.tsx
'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import CheckEmailForm from '@/components/forms/check-email-form';
import ForgotPasswordForm from '@/components/forms/forgot-password-form';
import NewPasswordForm from '@/components/forms/new-password-form';
import OTPForm from '@/components/forms/otp-form';
import ResetSuccessForm from '@/components/forms/reset-success-form';

export default function ForgotPasswordStepper() {
  const router = useRouter();
  const [currentForm, setCurrentForm] = useState('forgotPassword');

  const updateURL = (step: string) => {
    router.push(`/forgot-password?step=${step}`);
  };

  const handleNext = (nextStep: string) => {
    setCurrentForm(nextStep);
    updateURL(nextStep);
  };

  useEffect(() => {
    const handlePopState = () => {
      const urlParams = new URLSearchParams(window.location.search);
      const step = urlParams.get('step') || 'forgotPassword';
      setCurrentForm(step);
    };

    window.addEventListener('popstate', handlePopState);

    handlePopState();

    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  const renderForm = () => {
    switch (currentForm) {
      case 'forgotPassword':
        return <ForgotPasswordForm onNext={() => handleNext('checkEmail')} />;
      case 'checkEmail':
        return <CheckEmailForm onNext={() => handleNext('otp')} />;
      case 'otp':
        return <OTPForm onNext={() => handleNext('newPassword')} />;
      case 'newPassword':
        return <NewPasswordForm onNext={() => handleNext('resetSuccess')} />;
      case 'resetSuccess':
        return <ResetSuccessForm />;
      default:
        return <ForgotPasswordForm onNext={() => handleNext('checkEmail')} />;
    }
  };

  return <>{renderForm()}</>;
}
