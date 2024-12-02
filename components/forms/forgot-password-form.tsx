'use client';
import Image from 'next/image';
import { zodResolver } from '@hookform/resolvers/zod';
import { Mail } from 'lucide-react';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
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
import { useForgotPassword } from '@/react-query/hooks/auth/forgotPassword';
import { AuthFormProps } from '@/types';
import { validateEmail } from '@/utils/validateEmail';
import ButtonLoader from '../loaders/ButtonLoader';

const formSchema = z.object({
  email: z.string().email({ message: 'Enter a valid email address' })
});

type UserFormValue = z.infer<typeof formSchema>;

export default function ForgotPasswordForm({ onNext }: AuthFormProps) {
  const { mutateAsync, isError, isSuccess, isPending } =
    useForgotPassword(onNext);

  const form = useForm<UserFormValue>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: ''
    }
  });

  const onSubmit = async (data: UserFormValue) => {
    if (!validateEmail(data.email || '')) {
      return;
    }

    try {
      await mutateAsync({ email: data.email });
    } catch (error) {
      console.error('Error during mutation:', error);
    }
  };

  useEffect(() => {
    if (isError) {
      toast.error('User not found. Please provide correct email.');
    }

    if (isSuccess) {
      toast.success('Otp sent to the provided email.');
    }
  }, [isError, isSuccess]);

  return (
    <div className="relative z-10 flex w-full max-w-sm flex-col items-center justify-center space-y-8 rounded-lg bg-white/50 p-8 shadow-lg backdrop-blur-md">
      <div className="flex flex-col items-center space-y-1">
        <Image src={Logo} alt="Logo" className="h-24 w-24" />
        <h1 className="text-2xl text-black">Forgot Password?</h1>
        <p className="pt-3 text-center text-sm text-black">
          Don’t worry! It happens. Please enter your email address to recover
          your password.
        </p>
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
                      className="bg-white py-5 pl-10 text-slate-700"
                      type="email"
                      placeholder="Email Address"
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
          <Button
            className="ml-auto w-full bg-maroon text-white hover:bg-darkmaroon"
            type="submit"
          >
            {isPending ? <ButtonLoader /> : 'Continue'}
          </Button>
        </form>
      </Form>
    </div>
  );
}
