/* eslint-disable import/no-unused-modules */
import { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'Signin - QEF',
  description: 'Login to your account'
};

export default function SigninLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return children;
}
