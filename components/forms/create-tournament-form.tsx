/* eslint-disable max-lines */
'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { CustomUser } from '@/auth.config';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ERROR_MESSAGES } from '@/constants/errorMessage';
import { useCreateTournament } from '@/react-query/hooks/tournament/useCreateTournament';
import DateRangeSelector from '../date-range-picker-calander';
import { useUserPermissions } from '@/context/UserPermissionsContext';
import ButtonLoader from '../loaders/ButtonLoader';


const CreateTournamentForm = () => {
  const [startDate, setStartDate] = useState<Date | undefined>();
  const [endDate, setEndDate] = useState<Date | undefined>();
  const [tournamentName, setTournamentName] = useState('');
  const [tournamentShortName, setTournamentShortName] = useState('');
  const [location, setLocation] = useState('');

  const [errors, setErrors] = useState({
    tournamentName: '',
    tournamentShortName: '',
    location: '',
    startDate: '',
    endDate: ''
  });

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
    setErrors({
      tournamentName: '',
      tournamentShortName: '',
      location: '',
      startDate: '',
      endDate: ''
    });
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

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!tournamentName.trim())
      newErrors.tournamentName = ERROR_MESSAGES.required.tournamentName;
    if (!tournamentShortName.trim())
      newErrors.tournamentShortName =
        ERROR_MESSAGES.required.tournamentShortName;
    if (!location.trim()) newErrors.location = ERROR_MESSAGES.required.location;
    if (!/^[a-zA-Z,]*$/.test(location))
      newErrors.location = ERROR_MESSAGES.invalid.location;
    if (!startDate) newErrors.startDate = ERROR_MESSAGES.required.startDate;
    if (!endDate) newErrors.endDate = ERROR_MESSAGES.required.endDate;

    if (startDate && endDate && startDate >= endDate) {
      newErrors.startDate = ERROR_MESSAGES.invalid.dateRange;
      newErrors.endDate = ERROR_MESSAGES.invalid.dateRange;
    }

    setErrors((prev) => ({ ...prev, ...newErrors }));
    return Object.keys(newErrors).length === 0;
  };

  const handleCreateTournament = () => {
    if (!validateForm()) {
      toast.error('Please fix validation errors.');
      return;
    }

    const userEmail = user?.email;

    if (!userEmail) {
      toast.error(ERROR_MESSAGES.required.email);
      return;
    }

    // Ensure start_date and end_date are non-undefined
    if (!startDate || !endDate) {
      toast.error(ERROR_MESSAGES.required.starDateEndDate);
      return;
    }

    if (startDate >= endDate) {
      toast.error('Start Date must be earlier than End Date.');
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

  return (
    <div className="w-full max-w-[715px] rounded-lg py-5 md:p-6 md:py-0">
      <h2 className="mb-2 text-xl font-normal text-gray-800 md:mb-6">
        Create New Tournament
      </h2>
      <div className="space-y-4">
        <div>
          <Input
            type="text"
            label="Tournament Name"
            placeholder="Equestrian - Doha Tournament 2025"
            className={`mt-1 w-full bg-white ${
              errors.tournamentName && 'border-red-500'
            }`}
            value={tournamentName}
            onChange={(e) => {
              const trimmedValue = e.target.value.trim();
              setTournamentName(trimmedValue);
              if (errors.tournamentName)
                setErrors((prev) => ({ ...prev, tournamentName: '' }));
            }}
          />
          {errors.tournamentName && (
            <p className="text-sm text-red-500">{errors.tournamentName}</p>
          )}
        </div>
        <div>
          <Input
            type="text"
            label="Tournament Short Name"
            placeholder="Doha Tour 2025"
            className={`mt-1 w-full bg-white ${
              errors.tournamentShortName && 'border-red-500'
            }`}
            value={tournamentShortName}
            onChange={(e) => {
              setTournamentShortName(e.target.value);
              if (errors.tournamentShortName)
                setErrors((prev) => ({ ...prev, tournamentShortName: '' }));
            }}
          />
          <p className="mt-1 text-sm text-[#6C757D]">
            Generated URL: /{generateUrlSlug(tournamentShortName)}
          </p>
          {errors.tournamentShortName && (
            <p className="text-sm text-red-500">{errors.tournamentShortName}</p>
          )}
        </div>
        {/* Location */}
        <div>
          <Input
            label="Location"
            placeholder="Doha, Qatar"
            className={`mt-1 w-full bg-white ${
              errors.location && 'border-red-500'
            }`}
            value={location}
            onChange={(e) => {
              const updatedLocation = e.target.value
                .replace(/\s+/g, '')
                .replace(/[^a-zA-Z,]/g, '');

              setLocation(updatedLocation);
              if (errors.location)
                setErrors((prev) => ({ ...prev, location: '' }));
            }}
          />
          {errors.location && (
            <p className="text-sm text-red-500">{errors.location}</p>
          )}
        </div>
        <div className="flex gap-5">
          <Input
            label="Start Date *"
            placeholder="Oct 2, 2024"
            className={`w-full bg-white ${
              errors.startDate && 'border-red-500'
            }`}
            value={startDate ? startDate.toLocaleDateString() : ''}
            readOnly
          />
          <Input
            label="End Date *"
            placeholder="Sep 29, 2024"
            className={`w-full bg-white ${errors.endDate && 'border-red-500'}`}
            value={endDate ? endDate.toLocaleDateString() : ''}
            readOnly
          />
        </div>
        <DateRangeSelector
          startDate={startDate}
          endDate={endDate}
          onDateChange={(newStartDate, newEndDate) => {
            setStartDate(newStartDate);
            setEndDate(newEndDate);

            if (errors.startDate || errors.endDate) {
              setErrors((prev) => ({ ...prev, startDate: '', endDate: '' }));
            }
          }}
        />
      </div>

      <div className="mt-8 flex justify-end space-x-4">
        <Button
          variant="outline"
          className="bg-gray-200 text-gray-700"
          onClick={resetForm}
        >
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
