'use client';
import { Button } from '@/components/ui/button';
import Logo from '@/public/logo.svg';
import { AuthFormProps } from '@/types';
import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState } from 'react';

export default function OTPForm({ onNext }: AuthFormProps) {
  const [loading, setLoading] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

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

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const otpCode = otp.join('');
    if (otpCode.length < 6) {
      alert('Please enter the 6-digit code');
      return;
    }
    setLoading(true);

    onNext();
    setLoading(false);
  };

  return (
    <div className="relative z-10 flex w-full max-w-sm flex-col items-center justify-center space-y-6 rounded-lg bg-white/50 p-8 shadow-lg backdrop-blur-md">
      <div className="flex flex-col items-center space-y-4">
        <Image src={Logo} alt="Logo" className="h-24 w-24" />
        <h1 className="text-2xl text-black">Enter verification code</h1>
        <p className="pt-3 text-center text-sm text-black">
          Please enter the 6-digit code we sent to j***********e@gmail.com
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

        <Button
          disabled={loading}
          className="ml-auto w-full bg-maroon text-white hover:bg-red-700"
          type="submit"
        >
          Continue
        </Button>
      </form>
    </div>
  );
}
