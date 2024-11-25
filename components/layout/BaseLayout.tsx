import React from 'react';
import Header from './header';

const BaseLayout = ({
  title,
  children,
  className = ''
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className="relative min-h-screen p-4 md:p-8">
      {/* <Banner /> */}
      <div className="rounded-xl bg-white/50 p-4 backdrop-blur-md md:p-8">
        <Header pageTitle={title} />
        <div className={`mt-4 md:flex xl:space-x-4 ${className}`}>
          {children}
        </div>
      </div>
    </div>
  );
};

export default BaseLayout;
