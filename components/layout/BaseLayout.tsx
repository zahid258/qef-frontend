import React from 'react';
import Banner from '../banner';
import Header from './header';

const BaseLayout = ({
  title,
  children
}: {
  title: string;
  children: React.ReactNode;
}) => {
  return (
    <div className="relative min-h-screen bg-gray-100 p-4 md:p-8">
      <Banner />
      <div className="rounded-xl bg-white/50 p-4 backdrop-blur-md md:p-8">
        <Header pageTitle={title} />
        <div className="mt-4 md:flex md:space-x-4">{children}</div>
      </div>
    </div>
  );
};

export default BaseLayout;
