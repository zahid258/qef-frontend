'use client';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Input } from '@/components/ui/input';
import { useToast } from '@/components/ui/use-toast';
import { useCreateTournament } from '@/react-query/hooks/tournament/useCreateTournament';
import { useSession } from 'next-auth/react';
import { useEffect, useState } from 'react';
import ButtonLoader from '../loaders/ButtonLoader';

interface CustomUser {
  token: string;
  email: string;
}

const CreateTournamentForm = () => {
  const [startDate, setStartDate] = useState<Date | undefined>();
  const [endDate, setEndDate] = useState<Date | undefined>();
  const [tournamentName, setTournamentName] = useState('');
  const [tournamentShortName, setTournamentShortName] = useState('');
  const [location, setLocation] = useState('');

  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const token = user?.token;
  const { toast } = useToast();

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
      toast({
        title: 'Error',
        description: 'Please fill out all required fields.',
        variant: 'destructive'
      });
      return;
    }

    const userEmail = user?.email;

    if (!userEmail) {
      toast({
        title: 'Error',
        description: 'Email is required.',
        variant: 'destructive'
      });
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
      toast({
        title: 'Success',
        description: 'Tournament created successfully!'
      });
      resetForm();
    }

    if (isError) {
      toast({
        title: 'Error',
        description: 'An error occurred while creating the tournament.',
        variant: 'destructive'
      });
    }
  }, [isSuccess, isError, toast]);

  return (
    <div className="max-w-2xl rounded-lg py-5 md:p-6 md:py-0">
      <h2 className="mb-2 text-xl font-semibold text-gray-800 md:mb-6">
        Create New Tournament
      </h2>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Tournament Name<span className="text-red-500">*</span>
          </label>
          <Input
            placeholder="Equestrian - Paralympic Games Paris 2024"
            className="mt-1 w-full bg-white"
            value={tournamentName}
            onChange={(e) => setTournamentName(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Tournament Short Name
          </label>
          <Input
            placeholder="Paris Paralympics 2024"
            className="mt-1 w-full bg-white"
            value={tournamentShortName}
            onChange={(e) => setTournamentShortName(e.target.value)}
          />
        </div>

        {/* Generated URL */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Generated URL
          </label>
          <Input
            value="http://badges.qaf.com.qa/paris-paralympics-2024"
            className="mt-1 w-full bg-white text-gray-400"
            disabled
          />
        </div>

        {/* Location */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Location
          </label>
          <Input
            placeholder="Paris, France"
            className="mt-1 w-full bg-white"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
        </div>

        {/* Start Date and End Date */}
        <div className="grid grid-cols-1 gap-4 rounded-lg bg-white p-5 text-black md:grid-cols-2">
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
          className="bg-red-600 text-white"
        >
          {isPending ? <ButtonLoader /> : 'Create'}
        </Button>
      </div>
    </div>
  );
};

export default CreateTournamentForm;
