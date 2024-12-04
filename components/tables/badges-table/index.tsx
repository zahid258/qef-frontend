'use client';

import { useSession } from 'next-auth/react';
import Image from 'next/image';
import React, { useEffect, useState } from 'react';
import { CustomUser } from '@/auth.config';
import BadgeConfigurationPreview from '@/components/pages/badge-configuration/configure-badges';
import { Button } from '@/components/ui/button';
import { useTournament } from '@/context/TournamentContext';
import SlashIcon from '@/public/slash.svg';
import { useGetAllBadgeTemplates } from '@/react-query/hooks/badges/useGetBadgeTemplates';

interface BadgeConfigurationTableProps {
  onCreateClick: () => void;
}

const BadgeConfigurationTable: React.FC<BadgeConfigurationTableProps> = () => {
  const [showPreview, setShowPreview] = useState(false);
  const [isCreated, setIsCreated] = useState(false);

  const handleCreateNewClick = () => {
    setShowPreview(true);
  };

  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const token = user?.token;
  const role = user?.role;

  const { tournamentId } = useTournament();

  const { data: templates } = useGetAllBadgeTemplates(tournamentId, token);

  useEffect(() => {
    if (templates && templates?.templates.length >= 4) {
      setShowPreview(true);
      setIsCreated(true);
    }
  }, [templates]);

  const handleDownload = () => {
    const pdfUrl = '/files/QEF Badge Guidelines.pdf';
    const a = document.createElement('a');
    a.href = pdfUrl;
    a.download = 'QEF Badge Guidelines.pdf';
    a.click();
  };
  

  return (
    <div className="flex h-full w-full items-center justify-center md:flex">
      <div className="h-full w-full flex-grow">
        <h2 className="mb-4 text-lg font-normal text-black">
          Badge Configuration
        </h2>
        {showPreview ? (
          <div className="h-full">
            <BadgeConfigurationPreview
              isCreated={isCreated}
              setIsCreated={setIsCreated}
            />
          </div>
        ) : (
          <div className="flex h-full flex-col items-center justify-center space-y-4 p-10 pt-20 text-center">
            <div className="flex items-center justify-center rounded-full bg-gray-200 p-10">
              <Image
                src={SlashIcon}
                alt="No active badge configuration"
                className="h-16 w-16 text-gray-400"
              />
            </div>
            <p className="text-xl font-normal text-black">
              There is no active Badge Configuration
            </p>
            <p>
              Click{' '}
              <a onClick={handleDownload} href="#" className="text-maroon">
                here
              </a>{' '}
              to download the Badge Guidelines.
            </p>
            {role !== 'Admin' && (
              <Button onClick={handleCreateNewClick}>Create New</Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default BadgeConfigurationTable;
