'use client';
import { zodResolver } from '@hookform/resolvers/zod';
import { Lock } from 'lucide-react';
import Image from 'next/image';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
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
import { useResetPassword } from '@/react-query/hooks/auth/updatePassword';
import { AuthFormProps } from '@/types';
import { validatePassword } from '@/utils/validatePassword';
import ButtonLoader from '../loaders/ButtonLoader';
import toast from 'react-hot-toast';
import { useEffect } from 'react';

const formSchema = z.object({
  newPassword: z
    .string()
    .refine((val) => validatePassword(val, false), {
      message: 'Password must be 8-12 characters and include at least one uppercase letter, lowercase letter, number, and special character'
    }),
  confirmPassword: z
    .string()
    .refine((val) => validatePassword(val, false), {
      message: 'Password must be 8-12 characters and include at least one uppercase letter, lowercase letter, number, and special character'
    })
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"]
});

type UserFormValue = z.infer<typeof formSchema>;

export default function NewPasswordForm({ onNext }: AuthFormProps) {
  const defaultValues = {
    newPassword: '',
    confirmPassword: ''
  };

  const mutation = useResetPassword(onNext);

  const form = useForm<UserFormValue>({
    resolver: zodResolver(formSchema),
    defaultValues
  });

  const onSubmit = async (data: UserFormValue) => {
    const { newPassword, confirmPassword } = data;

    const token = localStorage.getItem('reset-token');

    if (!token) {
      toast.error('Token is not provided.');
      return;
    }

    try {
      await mutation.mutateAsync({ token, newPassword, confirmPassword });
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.message || 'An unexpected error occurred.';
      console.error('Error during mutation:', errorMessage);
      toast.error(errorMessage);
    }
  };

  useEffect(() => {
    if (mutation.isSuccess) {
      toast.success('Password reset successfully.');
    }
  }, [mutation.isSuccess]);

  return (
    <div className="relative z-10 flex w-full max-w-sm flex-col items-center justify-center space-y-4 rounded-lg bg-white/50 p-8 shadow-lg backdrop-blur-md">
      <div className="flex flex-col items-center space-y-1">
        <Image src={Logo} alt="Logo" className="h-24 w-24" />
        <h1 className="text-2xl text-black">Create new password</h1>
        <p className="pt-3 text-center text-sm text-black">
          Set the new password for your account so you can log in and access all
          the features.
        </p>
      </div>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="w-full space-y-4"
        >
          {/* New Password Field */}
          <FormField
            control={form.control}
            name="newPassword"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <div className="relative flex items-center">
                    <Lock className="absolute left-3 h-5 w-5 text-gray-400" />
                    <Input
                      className="bg-white py-5 pl-10 text-slate-700"
                      type="password"
                      placeholder="Enter new password"
                      {...field}
                    />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Confirm Password Field */}
          <FormField
            control={form.control}
            name="confirmPassword"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <div className="relative flex items-center">
                    <Lock className="absolute left-3 h-5 w-5 text-gray-400" />
                    <Input
                      className="bg-white py-5 pl-10 text-slate-700"
                      type="password"
                      placeholder="Confirm new password"
                      {...field}
                    />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button
            className="ml-auto w-full bg-maroon text-white hover:bg-darkmaroon"
            type="submit"
          >
            {mutation.isPending ? <ButtonLoader /> : 'Reset password'}
          </Button>
        </form>
      </Form>
    </div>
  );
}
