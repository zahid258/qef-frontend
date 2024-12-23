'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Logo from '@/public/logo.svg';
import AuthLayout from '@/components/layout/AuthLayout';
import { useSearchParams } from 'next/navigation';
import { useRouter } from 'next/navigation';

export default function RegistrationFilled() {
  // Get the query parameters from the URL
  const searchParams = useSearchParams();
  const registrationNumber = searchParams.get('registrationNumber'); // Get the registration number from the query

  const router = useRouter();

  return (
    <AuthLayout>
      {/* Registration Success Form */}
      <div className="relative z-10 w-full max-w-lg space-y-6 rounded-lg bg-white/60 p-8 text-center shadow-lg backdrop-blur-lg">
        <div className="flex items-center space-x-3">
          <Image src={Logo} alt="QEF Logo" className="size-16" />
          <h1 className="text-2xl font-semibold text-gray-800">
            Registration Form – IT Support
          </h1>
        </div>

        <p className="text-gray-600">
          Your registration for the tournament is complete! You can now log in
          to the portal using the registration number sent to your email to
          track the status of your registration.
        </p>

        {/* Display the registration number if available */}
        {registrationNumber && (
          <p className="mt-4 text-lg font-semibold text-gray-700">
            Your registration number is:{' '}
            <span className="text-blue-600">{registrationNumber}</span>
          </p>
        )}

        <Button
          onClick={() => {
            router.push(`/`);
          }}
          className="mt-6 w-full"
        >
          Navigate to Login
        </Button>
      </div>
    </AuthLayout>
  );
}
