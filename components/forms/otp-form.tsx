'use client';
import Image from 'next/image';
import Link from 'next/link';
import React, { useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import Logo from '@/public/logo.svg';
import { useVerifyOtp } from '@/react-query/hooks/auth/verifyOtp';
import { AuthFormProps } from '@/types';
import ButtonLoader from '../loaders/ButtonLoader';
import toast from 'react-hot-toast';

export default function OTPForm({ onNext }: AuthFormProps) {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const mutation = useVerifyOtp(onNext);

  const handleChange = (value: string, index: number) => {
    if (/^\d?$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      if (value && index < 5) {
        inputRefs.current[index + 1]?.focus();
      }
    }
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number
  ) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const otpCode = otp.join('');

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (otpCode.length < 6) {
      toast.error('Please enter the 6-digit code');
      return;
    }

    const token = localStorage.getItem('reset-token');

    if (!token) {
      toast.error('No token found. Please request a new OTP.');
      return;
    }

    try {
      await mutation.mutateAsync({ token, otpCode });
    } catch (error: any) {
      const errorMessage =
      error.response?.data?.message || 'An unexpected error occurred.';
      console.error('Error during mutation:', errorMessage);
      toast.error(errorMessage);
    }
  };

  return (
    <div className="relative z-10 flex w-full max-w-sm flex-col items-center justify-center space-y-6 rounded-lg bg-white/50 p-8 shadow-lg backdrop-blur-md">
      <div className="flex flex-col items-center space-y-4">
        <Image src={Logo} alt="Logo" className="h-24 w-24" />
        <h1 className="text-2xl text-black">Enter verification code</h1>
        <p className="pt-3 text-center text-sm text-black">
          Please enter the 6-digit code we sent to your email
        </p>
      </div>

      <form onSubmit={onSubmit} className="w-full space-y-4">
        <div className="flex justify-center space-x-2">
          {otp.map((_, index) => (
            <input
              key={index}
              type="text"
              inputMode="numeric"
              maxLength={1}
              className="h-10 w-10 rounded-lg border border-gray-300 bg-white text-center text-lg text-black focus:outline-none focus:ring-2 focus:ring-maroon"
              value={otp[index]}
              onChange={(e) => handleChange(e.target.value, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              ref={(el) => (inputRefs.current[index] = el)}
            />
          ))}
        </div>

        <Link
          href="/forgot-password"
          className="flex justify-center text-sm text-maroon hover:underline"
        >
          Resend OTP
        </Link>

        {mutation.isError && (
          <p className="text-sm text-red-500">Error verifying OTP</p>
        )}

        <Button
          disabled={false}
          className="ml-auto w-full bg-maroon text-white hover:bg-darkmaroon"
          type="submit"
        >
          {mutation.isPending ? <ButtonLoader /> : 'Continue'}
        </Button>
      </form>
    </div>
  );
}
