import UserAuthForm from '@/components/forms/user-auth-form';
import LoginBanner from '@/public/login-banner.jpeg';
import Logo from '@/public/logo.svg';
import { Metadata } from 'next';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Signin - QEF',
  description: 'Login to your account'
};

export default function Signin() {
  return (
    <div className="relative flex h-screen w-full items-center justify-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={LoginBanner}
          alt="Background Image"
          layout="fill"
          className="object-cover object-center opacity-90"
        />
        <div className="absolute inset-0 bg-white/20" />
      </div>

      {/* Login Container */}
      <div className="relative z-10 flex w-full max-w-sm flex-col items-center justify-center space-y-8 rounded-lg bg-white/50 p-8 shadow-lg backdrop-blur-md">
        <div className="flex flex-col items-center space-y-1">
          <Image src={Logo} alt="Logo" className="h-24 w-24" />
          <h1 className="text-2xl text-black">Login</h1>
        </div>
        <UserAuthForm />
      </div>

      {/* Footer */}
      <div className="absolute bottom-4 text-sm text-white">
        All Rights Reserved for Qatar Equestrian Federation 2024
      </div>
    </div>
  );
}
