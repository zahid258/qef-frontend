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
import DatePickerModal from '../DatePickerModal';

const CreateTournamentForm = () => {
  const [startDate, setStartDate] = useState<Date | undefined>();
  const [endDate, setEndDate] = useState<Date | undefined>();
  const [tournamentName, setTournamentName] = useState('');
  const [tournamentShortName, setTournamentShortName] = useState('');
  const [location, setLocation] = useState('');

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
      <h2 className="mb-2 text-xl font-semibold text-gray-800 md:mb-6">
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
        </div>
        {/* Generated URL */}
        <div>
          <Input
            label="Generated URL"
            placeholder="/doha-tour-2025"
            className="mt-1 w-full bg-white text-gray-400"
            disabled
          />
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
        {/* <div className="grid grid-cols-1 gap-4 rounded-lg bg-white p-5 text-black md:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Start Date<span className="text-red-500">*</span>
            </label>
            <Calendar
              selected={startDate}
              onSelect={setStartDate}
              className="mt-1"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              End Date<span className="text-red-500">*</span>
            </label>
            <Calendar
              selected={endDate}
              onSelect={setEndDate}
              className="mt-1"
            />
          </div>
        </div> */}
        <div className="flex w-full gap-4 rounded-lg bg-white p-3 text-black">
          <div className="flex flex-col items-start justify-start gap-4">
            {['Today', 'Tomorrow', 'Next Week', 'Next Month', 'Next Year'].map(
              (type) => (
                <button key={type} onClick={() => handlePredefinedDate(type)}>
                  {type}
                </button>
              )
            )}
            <span className="text-[16px]">- Days Starting Today</span>
          </div>
          <div className="flex">
            <Calendar
              selected={startDate ?? undefined}
              onSelect={setStartDate}
            />
            <Calendar selected={endDate ?? undefined} onSelect={setEndDate} />
          </div>
        </div>{' '}
      </div>

      {/* Buttons */}
      <div className="mt-8 flex justify-end space-x-4">
        <Button variant="outline" className="bg-gray-200 text-gray-700">
          Discard
        </Button>
        <Button
          onClick={handleCreateTournament}
          disabled={isPending}
          className="bg-red-600 text-white"
        >
          {isPending ? <ButtonLoader /> : 'Create'}
        </Button>
      </div>
    </div>
  );
};

export default CreateTournamentForm;
