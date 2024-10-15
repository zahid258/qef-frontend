'use client';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import Logo from '@/public/logo.svg';
import { zodResolver } from '@hookform/resolvers/zod';
import { Lock, Mail } from 'lucide-react';
import { signIn } from 'next-auth/react';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import ButtonLoader from '../loaders/ButtonLoader';


import toast from 'react-hot-toast';


const formSchema = z.object({
  email: z
    .string()
    .email({ message: 'Enter a valid email address' })
    .optional(),
  password: z
    .string()
    .min(6, { message: 'Password must be at least 6 characters' })
    .optional()
});

type UserFormValue = z.infer<typeof formSchema>;

export default function UserAuthForm() {
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl');
  const [loading, setLoading] = useState(false);
  const defaultValues: UserFormValue = {
    email: '',
    password: ''
  };

  const form = useForm<UserFormValue>({
    resolver: zodResolver(formSchema),
    defaultValues
  });

  const onSubmit = async (data: UserFormValue) => {
    setLoading(true);
    try {
      console.log('Form submission started:', data);

      const result = await signIn('credentials', {
        redirect: false,
        email: data.email,
        password: data.password
      });

      console.log('Sign-in result:', result);

      if (result?.error) {

        toast.error('Incorrect email or password. Please Try Again.');
      } else {
        toast.success('Login successful!');

        console.log('Login successful, redirecting...');

        window.location.href = callbackUrl || '/create';
      }
    } catch (error) {
      console.error('Error during sign-in:', error);

      if (error instanceof Error) {
        toast.error('Error during sign in: ' + error.message);
      } else {
        toast.error('An unknown error occurred during sign in.');
      }
    } finally {
      setLoading(false);
      console.log('Form submission completed');
    }
  };

  return (
    <div className="relative z-10 flex w-full max-w-sm flex-col items-center justify-center space-y-8 rounded-lg bg-white/50 p-4 shadow-lg backdrop-blur-md md:p-8">
      <div className="flex flex-col items-center space-y-1">
        <Image src={Logo} alt="Logo" className="h-24 w-24" />
        <h1 className="text-xl text-black md:text-2xl">Login</h1>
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
                      className="bg-white py-5 pl-10 text-xs text-slate-700 md:text-sm"
                      type="email"
                      placeholder="Email Address"
                      disabled={loading}
                      {...field}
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
                      className="bg-white py-5 pl-10 text-xs text-slate-700 md:text-sm"
                      type="password"
                      placeholder="Password"
                      disabled={loading}
                      {...field}
                    />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Link
            href="/forgot-password"
            className="flex justify-center text-xs text-maroon hover:underline md:text-sm"
          >
            Forgot password?
          </Link>

          <Button
            disabled={loading}
            className="ml-auto w-full bg-maroon text-xs text-white hover:bg-red-700 md:text-sm"
            type="submit"
          >
            {loading ? <ButtonLoader /> : ' Login'}
          </Button>
        </form>
      </Form>
    </div>
  );
}
