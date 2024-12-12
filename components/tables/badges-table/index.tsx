'use client';

import { useSession } from 'next-auth/react';
import Image from 'next/image';
import React, { useEffect, useState } from 'react';
import { CustomUser } from '@/auth.config';
import BadgeConfigurationPreview from '@/components/pages/badge-configuration/configure-badges';
import ButtonLoader from '@/components/loaders/ButtonLoader';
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
    setIsCreated(false); // Set isCreated to false when creating new
  };

  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const token = user?.token;
  const role = user?.role;

  const { tournamentId } = useTournament();

  const { data: templates, isLoading } = useGetAllBadgeTemplates(
    tournamentId,
    token
  );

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
        ) : isLoading ? (
          <div className="fixed inset-0 flex items-center justify-center">
            <div className="scale-150">
              <ButtonLoader />
            </div>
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
            {role !== 'Admin' ? (
              <Button onClick={handleCreateNewClick}>Create New</Button>
            ) : (
              <div className="flex items-center gap-2 rounded-lg bg-gray-50 p-4 text-sm text-gray-800 shadow-sm">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 text-maroon"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>
                  Admin people do not have permission to create new badges.
                  Please contact a Super Admin for badge-related requests.
                </span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default BadgeConfigurationTable;
