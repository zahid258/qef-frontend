'use client';
import { CustomUser } from '@/auth.config';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Input } from '@/components/ui/input';
import { useCreateTournament } from '@/react-query/hooks/tournament/useCreateTournament';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import ButtonLoader from '../loaders/ButtonLoader';
import DateRangeSelector from '../date-range-picker-calander';
import { useUserPermissions } from '@/context/UserPermissionsContext';

const CreateTournamentForm = () => {
  const [startDate, setStartDate] = useState<Date | undefined>();
  const [endDate, setEndDate] = useState<Date | undefined>();
  const [tournamentName, setTournamentName] = useState('');
  const [tournamentShortName, setTournamentShortName] = useState('');
  const [location, setLocation] = useState('');

  const generateUrlSlug = (name: string) => {
    return name.toLowerCase().replace(/\s+/g, '-');
  };

  const router = useRouter();

  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const token = user?.token;

  const resetForm = () => {
    setTournamentName('');
    setTournamentShortName('');
    setLocation('');
    setStartDate(undefined);
    setEndDate(undefined);
  };

  const { hasPermission } = useUserPermissions();

  // If the user does not have the required permission, redirect them
  if (!hasPermission('Create Tournaments')) {
    router.push('/portal');
    return null;
  }

  const {
    mutate: createTournament,
    isPending,
    isError,
    isSuccess
  } = useCreateTournament();

  const handleCreateTournament = () => {
    if (!tournamentName || !startDate || !endDate) {
      toast.error('Please fill out all required fields.');
      return;
    }

    const userEmail = user?.email;

    if (!userEmail) {
      toast.error('Email is required.');
      return;
    }

    const requestBody = {
      email: userEmail,
      official_full_name: tournamentName,
      short_name: tournamentShortName,
      start_date: startDate,
      end_date: endDate,
      location,
      status: 'active'
    };

    createTournament({ ...requestBody, token });
  };

  useEffect(() => {
    if (isSuccess) {
      toast.success('Tournament created successfully!');
      resetForm();
      router.push('/portal');
    }

    if (isError) {
      toast.error('An error occurred while creating the tournament.');
    }
  }, [isSuccess, isError]);
  const handlePredefinedDate = (type: string) => {
    const today = new Date();
    let newStartDate: Date;
    let newEndDate: Date;

    switch (type) {
      case 'Today':
        newStartDate = new Date(today);
        newEndDate = new Date(today);
        break;
      case 'Tomorrow':
        newStartDate = new Date(today);
        newEndDate = new Date(today.setDate(today.getDate() + 1));
        break;
      case 'Next Week':
        newStartDate = new Date(today);
        newEndDate = new Date(today.setDate(today.getDate() + 7));
        break;
      case 'Next Month':
        newStartDate = new Date(today);
        newEndDate = new Date(today.setMonth(today.getMonth() + 1));
        break;
      case 'Next Year':
        newStartDate = new Date(today);
        newEndDate = new Date(today.setFullYear(today.getFullYear() + 1));
        break;
      default:
        newStartDate = today;
        newEndDate = today;
    }

    setStartDate(newStartDate);
    setEndDate(newEndDate);
  };
  return (
    <div className="w-full max-w-[715px] rounded-lg py-5 md:p-6 md:py-0">
      <h2 className="mb-2 text-xl font-normal text-gray-800 md:mb-6">
        Create New Tournament
      </h2>
      <div className="space-y-4">
        <div>
          <Input
            label="Tournament Name"
            placeholder="Equestrian - Doha Tournament 2025"
            className="mt-1 w-full bg-white"
            value={tournamentName}
            onChange={(e) => setTournamentName(e.target.value)}
          />
        </div>
        <div>
          <Input
            label="Tournament Short Name"
            placeholder="Doha Tour 2025"
            className="mt-1 w-full bg-white"
            value={tournamentShortName}
            onChange={(e) => setTournamentShortName(e.target.value)}
          />
          <p className="mt-1 text-sm text-[#6C757D]">
            Generated URL: /{generateUrlSlug(tournamentShortName)}
          </p>
        </div>
        {/* Location */}
        <div>
          <Input
            label="Location"
            placeholder="Doha, Qatar"
            className="mt-1 w-full bg-white"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
        </div>
        {/* Start Date and End Date */}
        <div className="flex gap-5">
          <Input
            label="Start Date *"
            placeholder="Oct 2, 2024"
            className="w-full bg-white"
            value={startDate ? startDate.toLocaleDateString() : ''}
            onFocus={() => setStartDate(undefined)}
          />
          <Input
            label="End Date *"
            placeholder="Sep 29, 2024"
            className="w-full bg-white"
            value={endDate ? endDate.toLocaleDateString() : ''}
            onFocus={() => setEndDate(undefined)}
          />
        </div>
        <div className="flex">
          <DateRangeSelector
            startDate={startDate}
            endDate={endDate}
            onDateChange={(newStartDate, newEndDate) => {
              setStartDate(newStartDate);
              setEndDate(newEndDate);
            }}
          />
        </div>
      </div>

      {/* Buttons */}
      <div className="mt-8 flex justify-end space-x-4">
        <Button variant="outline" className="bg-gray-200 text-gray-700">
          Discard
        </Button>
        <Button
          onClick={handleCreateTournament}
          disabled={isPending}
          className="bg-maroon text-white"
        >
          {isPending ? <ButtonLoader /> : 'Create'}
        </Button>
      </div>
    </div>
  );
};

export default CreateTournamentForm;
