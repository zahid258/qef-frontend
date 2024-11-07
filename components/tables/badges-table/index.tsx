'use client';
import BadgeConfigurationPreview from '@/components/configure-badges';
import { Button } from '@/components/ui/button';
import { useTournament } from '@/context/TournamentContext';
import SlashIcon from '@/public/slash.svg';
import { useGetAllBadgeTemplates } from '@/react-query/hooks/badges/useGetBadgeTemplates';
import Image from 'next/image';
import { useEffect, useState } from 'react';

interface BadgeConfigurationTableProps {
  onCreateClick: () => void;
}

export default function BadgeConfigurationTable({
  onCreateClick
}: BadgeConfigurationTableProps) {
  const [showPreview, setShowPreview] = useState(false);
  const [isCreated, setIsCreated] = useState(false);

  const handleCreateNewClick = () => {
    setShowPreview(true);
  };

  const { tournamentId } = useTournament();

  const {
    data: templates,
    error,
    isLoading
  } = useGetAllBadgeTemplates(tournamentId);

  useEffect(() => {
    if (templates && templates?.templates.length === 4) {
      setShowPreview(true);
      setIsCreated(true);
    }
  }, [templates]);

  return (
    <div className="flex h-full w-full items-center justify-center ps-3 md:flex">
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
          <div className="flex h-full flex-col items-center justify-center space-y-4 p-10 text-center">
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
              <a href="#" className="text-maroon">
                here
              </a>{' '}
              to download the Badge Guidelines.
            </p>
            <Button
              className="bg-maroon text-white"
              onClick={handleCreateNewClick}
            >
              Create New
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
