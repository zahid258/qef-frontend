import React from 'react';
import Banner from '../banner';
import CopyrightFooter from './copyright-footer';

const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="relative flex h-screen w-full flex-col items-center justify-center p-3">
      <Banner />

      {children}

      {/* Footer */}
      <CopyrightFooter />
    </div>
  );
};

export default AuthLayout;
