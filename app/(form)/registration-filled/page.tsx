'use client';

import Image from 'next/image';
import Banner from '@/components/banner';
import { Button } from '@/components/ui/button';
import Logo from '@/public/logo.svg';

export default function RegistrationFilled() {
  return (
    <div className="relative flex h-screen w-full flex-col items-center justify-center p-3">
      {/* Background Image Banner */}
      <Banner />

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

        <Button
          onClick={() => {
            window.location.href = '/';
          }}
          className="mt-6 w-full bg-maroon py-3 text-white hover:bg-red-700"
        >
          Navigate to Login
        </Button>
      </div>
    </div>
  );
}
