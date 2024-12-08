/* eslint-disable max-lines */
'use client';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Briefcase,
  Key,
  Lock,
  Mail,
  Phone,
  User,
  UserCheck
} from 'lucide-react';
import { signIn } from 'next-auth/react';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { validateEmail } from '@/utils/validateEmail';
import { validatePhoneNumber } from '@/utils/validatePhoneNumber';
import Logo from '@/public/logo.svg';
import { SignupSchema } from '@/lib/signup-schema';
import { Input } from '@/components/ui/input';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage
} from '@/components/ui/form';
import { Button } from '@/components/ui/button';

type UserFormValue = z.infer<typeof SignupSchema>;

export default function UserSignupForm() {
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl');
  const [loading, setLoading] = useState(false);

  const defaultValues: UserFormValue = {
    email: '',
    password: '',
    first_name: '',
    last_name: '',
    phone_number: '',
    national_id: '',
    arb_first_name: '',
    arb_last_name: '',
    occupation: ''
  };

  const form = useForm<UserFormValue>({
    resolver: zodResolver(SignupSchema),
    defaultValues
  });

  const onSubmit = async (data: UserFormValue) => {
    if (!validateEmail(data.email)) {
      return;
    }

    if (!validatePhoneNumber(data.phone_number)) {
      return;
    }
    setLoading(true);
    signIn('credentials', {
      email: data.email,
      password: data.password,
      callbackUrl: callbackUrl ?? '/dashboard'
    }).finally(() => setLoading(false));
  };

  return (
    <div className="relative z-10 mb-5 flex w-full max-w-lg flex-col items-center justify-center space-y-8 rounded-lg bg-white/50 p-4 shadow-lg backdrop-blur-md md:p-8 ">
      <div className="flex flex-col items-center space-y-1">
        <Image src={Logo} alt="Logo" className="h-24 w-24" />
        <h1 className="text-xl text-black md:text-2xl">Register</h1>
      </div>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="w-full space-y-4"
        >
          {/* Email Field */}
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <div className="relative flex items-center">
                    <Mail className="absolute left-3 h-5 w-5 text-gray-400" />
                    <Input
                      className="bg-white py-2 pl-10 text-xs text-slate-700 md:text-sm"
                      type="email"
                      placeholder="Email Address *"
                      disabled={loading}
                      {...field}
                      onChange={(e) =>
                        field.onChange(e.target.value.toLowerCase())
                      }
                    />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Password Field */}
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <div className="relative flex items-center">
                    <Lock className="absolute left-3 h-5 w-5 text-gray-400" />
                    <Input
                      className="bg-white py-2 pl-10 text-xs text-slate-700 md:text-sm"
                      type="password"
                      placeholder="Password *"
                      disabled={loading}
                      {...field}
                    />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* First Name and Last Name Fields */}
          <div className="flex flex-col space-y-2 md:flex-row md:space-x-4 md:space-y-0">
            {/* First Name Field */}
            <FormField
              control={form.control}
              name="first_name"
              render={({ field }) => (
                <FormItem className="flex-1">
                  <FormControl>
                    <div className="relative flex items-center">
                      <User className="absolute left-3 h-5 w-5 text-gray-400" />
                      <Input
                        className="bg-white py-2 pl-10 text-xs text-slate-700 md:text-sm"
                        type="text"
                        placeholder="First Name *"
                        disabled={loading}
                        {...field}
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Last Name Field */}
            <FormField
              control={form.control}
              name="last_name"
              render={({ field }) => (
                <FormItem className="flex-1">
                  <FormControl>
                    <div className="relative flex items-center">
                      <User className="absolute left-3 h-5 w-5 text-gray-400" />
                      <Input
                        className="bg-white py-2 pl-10 text-xs text-slate-700 md:text-sm"
                        type="text"
                        placeholder="Last Name *"
                        disabled={loading}
                        {...field}
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          {/* Phone Number and National ID Fields */}
          <div className="flex flex-col space-y-2 md:flex-row md:space-x-4 md:space-y-0">
            {/* Phone Number Field */}
            <FormField
              control={form.control}
              name="phone_number"
              render={({ field }) => (
                <FormItem className="flex-1">
                  <FormControl>
                    <div className="relative flex items-center">
                      <Phone className="absolute left-3 h-5 w-5 text-gray-400" />
                      <Input
                        className="bg-white py-2 pl-10 text-xs text-slate-700 md:text-sm"
                        type="tel"
                        placeholder="Phone Number *"
                        disabled={loading}
                        {...field}
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* National ID Field */}
            <FormField
              control={form.control}
              name="national_id"
              render={({ field }) => (
                <FormItem className="flex-1">
                  <FormControl>
                    <div className="relative flex items-center">
                      <Key className="absolute left-3 h-5 w-5 text-gray-400" />
                      <Input
                        className="bg-white py-2 pl-10 text-xs text-slate-700 md:text-sm"
                        type="text"
                        placeholder="National ID *"
                        disabled={loading}
                        {...field}
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          {/* Arabic First Name and Arabic Last Name Fields */}
          <div className="flex flex-col space-y-2 md:flex-row md:space-x-4 md:space-y-0">
            {/* Arabic First Name Field (Optional) */}
            <FormField
              control={form.control}
              name="arb_first_name"
              render={({ field }) => (
                <FormItem className="flex-1">
                  <FormControl>
                    <div className="relative flex items-center">
                      <UserCheck className="absolute left-3 h-5 w-5 text-gray-400" />
                      <Input
                        arabic
                        className="bg-white py-2 pl-10 text-xs text-slate-700 md:text-sm"
                        type="text"
                        placeholder="Arabic First Name"
                        disabled={loading}
                        {...field}
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Arabic Last Name Field (Optional) */}
            <FormField
              control={form.control}
              name="arb_last_name"
              render={({ field }) => (
                <FormItem className="flex-1">
                  <FormControl>
                    <div className="relative flex items-center">
                      <UserCheck className="absolute left-3 h-5 w-5 text-gray-400" />
                      <Input
                        arabic
                        className="bg-white py-2 pl-10 text-xs text-slate-700 md:text-sm"
                        type="text"
                        placeholder="Arabic Last Name"
                        disabled={loading}
                        {...field}
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          {/* Occupation Field (Optional) */}
          <FormField
            control={form.control}
            name="occupation"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <div className="relative flex items-center">
                    <Briefcase className="absolute left-3 h-5 w-5 text-gray-400" />
                    <Input
                      className="bg-white py-2 pl-10 text-xs text-slate-700"
                      type="text"
                      placeholder="Occupation (Optional)"
                      disabled={loading}
                      {...field}
                    />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Submit Button */}
          <Button
            disabled={loading}
            className="ml-auto w-full bg-maroon text-white hover:bg-darkmaroon"
            type="submit"
          >
            Register
          </Button>

          {/* Link to Login */}
          <p className="text-center text-sm text-gray-600">
            Already have an account?{' '}
            <Link href="/" className="text-maroon hover:underline">
              Login
            </Link>
          </p>
        </form>
      </Form>
    </div>
  );
}
