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
import { zodResolver } from '@hookform/resolvers/zod';
import { Lock, Mail } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { useMutation } from '@tanstack/react-query';
import Link from 'next/link';
import Image from 'next/image';
import Logo from '@/public/logo.svg';
import { loginUser } from '@/apiService/login';

const formSchema = z.object({
  role: z.enum(['super-admin', 'user']),
  email: z
    .string()
    .email({ message: 'Enter a valid email address' })
    .optional(),
  password: z
    .string()
    .min(6, { message: 'Password must be at least 6 characters' })
    .optional(),
  reg_num: z.string().optional()
});

type UserFormValue = z.infer<typeof formSchema>;

export default function UserAuthForm() {
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl');
  const [loading, setLoading] = useState(false);
  const defaultValues: UserFormValue = {
    role: 'user',
    email: '',
    password: '',
    reg_num: ''
  };

  const form = useForm<UserFormValue>({
    resolver: zodResolver(formSchema),
    defaultValues
  });

  const mutation = useMutation({
    mutationFn: (data: UserFormValue) => loginUser(data),
    onSuccess: (result) => {
      console.log('Login successful, token:', result.token);
      localStorage.setItem('token', result.token);
      window.location.href = callbackUrl ?? '/create';
    },
    onError: (error: any) => {
      console.error('Error during login:', error.message);
    }
  });

  const onSubmit = async (data: UserFormValue) => {
    setLoading(true);
    try {
      await mutation.mutateAsync(data);
    } catch (error) {
      console.error('Error during mutation:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative z-10 flex w-full max-w-sm flex-col items-center justify-center space-y-8 rounded-lg bg-white/50 p-8 shadow-lg backdrop-blur-md">
      <div className="flex flex-col items-center space-y-1">
        <Image src={Logo} alt="Logo" className="h-24 w-24" />
        <h1 className="text-2xl text-black">Login</h1>
      </div>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="w-full space-y-4"
        >
          {/* Role Selection */}
          <FormField
            control={form.control}
            name="role"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <select
                    {...field}
                    className="w-full rounded border p-2"
                    disabled={loading}
                  >
                    <option value="" disabled>
                      Select your role
                    </option>
                    <option value="super-admin">Super Admin</option>
                    <option value="user">User</option>
                  </select>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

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
                      className="bg-white py-5 pl-10 text-slate-700"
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
                      className="bg-white py-5 pl-10 text-slate-700"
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

          {/* Registration Number Field - Only shown for 'user' role */}
          {form.watch('role') === 'user' && (
            <FormField
              control={form.control}
              name="reg_num"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <div className="relative flex items-center">
                      <Input
                        className="bg-white py-5 pl-10 text-slate-700"
                        type="text"
                        placeholder="Registration Number"
                        disabled={loading}
                        {...field}
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          )}

          <Link
            href="/forgot-password"
            className="flex justify-center text-sm text-maroon hover:underline"
          >
            Forgot password?
          </Link>

          <Button
            disabled={loading}
            className="ml-auto w-full bg-maroon text-white hover:bg-red-700"
            type="submit"
          >
            Login
          </Button>
        </form>
      </Form>
    </div>
  );
}
