'use client';
import { zodResolver } from '@hookform/resolvers/zod';
import { Key, Lock, Mail } from 'lucide-react';
import { signIn } from 'next-auth/react';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { FieldValues, useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import * as z from 'zod';
import { validateEmail } from '@/utils/validateEmail';
import Logo from '@/public/logo.svg';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage
} from '@/components/ui/form';
import { Button } from '@/components/ui/button';
import ButtonLoader from '../loaders/ButtonLoader';

const adminFormSchema = z.object({
  email: z
    .string({ required_error: 'Email is required' })
    .email({ message: 'Enter a valid email address' }),
  password: z
    .string({ required_error: 'Password is required' })
    .min(6, { message: 'Password must be at least 6 characters' })
});

const individualFormSchema = z.object({
  registrationNumber: z
    .string({ required_error: 'Registration number is required' })
    .min(1, { message: 'Registration number is required' })
});

export default function UserAuthForm() {
  const [loading, setLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState('individual');
  const currentSchema =
    selectedRole === 'admin' ? adminFormSchema : individualFormSchema;

  const form = useForm({
    resolver: zodResolver(currentSchema),
    defaultValues: {
      email: '',
      password: '',
      registrationNumber: ''
    }
  });

  const onSubmit = async (data: FieldValues) => {
    setLoading(true);

    if (selectedRole === 'admin' && !validateEmail(data.email)) {
      setLoading(false);
      return;
    }

    try {
      const result = await signIn('credentials', {
        redirect: false,
        email: selectedRole === 'admin' ? data.email : undefined,
        password: selectedRole === 'admin' ? data.password : undefined,
        reg_num:
          selectedRole === 'individual' ? data.registrationNumber : undefined
      });

      if (result?.error) {
        console.log(result);
        toast.error('Incorrect email or password. Or your account Status is currently not approved.');
      } else {
        toast.success('Login successful!');
        // window.location.href = callbackUrl || '/portal';
      }
    } catch (error) {
      console.error('Error during sign-in:', error);

      if (error instanceof Error) {
        toast.error('Error during sign-in: ' + error.message);
      } else {
        toast.error('An unknown error occurred during sign-in.');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (selectedRole === 'admin') {
      form.unregister('registrationNumber');
    } else if (selectedRole === 'individual') {
      form.unregister(['email', 'password']);
    }
  }, [selectedRole, form]);

  return (
    <div className="relative z-10 flex w-full max-w-sm flex-col items-center justify-center space-y-8 rounded-lg bg-white/50 p-0 shadow-lg backdrop-blur-md">
      {/* Tabs */}
      <Tabs
        defaultValue="individual"
        onValueChange={(value) => setSelectedRole(value)}
        className="w-full"
      >
        <TabsList className="flex w-full justify-around border-b-[1px] border-white bg-transparent">
          <TabsTrigger
            value="admin"
            className="w-1/2 data-[state=active]:bg-maroon data-[state=active]:text-white data-[state=inactive]:text-maroon"
          >
            Admins & Supervisors
          </TabsTrigger>
          <TabsTrigger
            value="individual"
            className="w-1/2 data-[state=active]:bg-maroon data-[state=active]:text-white data-[state=inactive]:text-maroon"
          >
            Individuals
          </TabsTrigger>
        </TabsList>

        <div className="h-[55vh] min-h-[25rem] p-5">
          <div className="mt-6 flex flex-col items-center space-y-1">
            <Image src={Logo} alt="Logo" className="h-24 w-24" />
            <h1 className="text-xl text-black md:text-2xl">
              {selectedRole === 'admin'
                ? 'Admin & Supervisor Login'
                : 'Individual Login'}
            </h1>
          </div>

          {/* Admin Login */}
          <TabsContent value="admin">
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="w-full space-y-4"
              >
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
                  className="ml-auto w-full bg-maroon text-xs text-white hover:bg-darkmaroon md:text-sm"
                  type="submit"
                >
                  {loading ? <ButtonLoader /> : 'Login'}
                </Button>
              </form>
            </Form>
          </TabsContent>

          {/* Individual Login */}
          <TabsContent value="individual">
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="mt-8 w-full space-y-8"
              >
                <FormField
                  control={form.control}
                  name="registrationNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <div className="relative flex items-center">
                          <Key className="absolute left-3 h-5 w-5 text-gray-400" />
                          <Input
                            className="bg-white py-5 pl-10 text-xs text-slate-700 md:text-sm"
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
                <Button
                  disabled={loading}
                  className="ml-auto w-full bg-maroon text-xs text-white hover:bg-darkmaroon md:text-sm"
                  type="submit"
                >
                  {loading ? <ButtonLoader /> : 'Login'}
                </Button>
              </form>
            </Form>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
