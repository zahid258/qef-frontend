/* eslint-disable no-useless-escape */
/* eslint-disable max-lines */
'use client';
import { isBefore, parse } from 'date-fns';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { CustomUser } from '@/auth.config';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ERROR_MESSAGES } from '@/constants/errorMessage';
import { useCreateTournament } from '@/react-query/hooks/tournament/useCreateTournament';
import DateRangeSelector from '../date-range-picker-calander';
import ButtonLoader from '../loaders/ButtonLoader';
import DiscardChangesModal from '../modal/discard-changes-modal';

const CreateTournamentForm = () => {
  const [startDate, setStartDate] = useState<Date | undefined>();
  const [endDate, setEndDate] = useState<Date | undefined>();
  const [startInput, setStartInput] = useState('');
  const [endInput, setEndInput] = useState('');
  const [tournamentName, setTournamentName] = useState('');
  const [tournamentShortName, setTournamentShortName] = useState('');
  const [location, setLocation] = useState('');
  const [discardModal, setDiscardModal] = useState(false);

  const [errors, setErrors] = useState({
    tournamentName: '',
    tournamentShortName: '',
    location: '',
    startDate: '',
    endDate: ''
  });

  const router = useRouter();
  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const token = user?.token;

  const {
    mutateAsync: createTournament,
    isPending,
    isSuccess
  } = useCreateTournament();

  const resetForm = () => {
    setTournamentName('');
    setTournamentShortName('');
    setLocation('');
    setStartDate(undefined);
    setEndDate(undefined);
    setStartInput('');
    setEndInput('');
    setErrors({
      tournamentName: '',
      tournamentShortName: '',
      location: '',
      startDate: '',
      endDate: ''
    });
    setDiscardModal(false);
  };

  const validateForm = (): Record<string, string> => {
    const newErrors: Record<string, string> = {};

    const locationPattern =
      /^(?=.*[a-zA-Z])(?=.*[^\s])[a-zA-Z0-9\s!@#$%^&*(),.?":{}|<>]+$/;

    if (!tournamentName.trim()) {
      newErrors.tournamentName = ERROR_MESSAGES.required.tournamentName;
      return newErrors;
    }

    if (!tournamentShortName.trim()) {
      newErrors.tournamentShortName =
        ERROR_MESSAGES.required.tournamentShortName;

      return newErrors;
    }

    if (!location.trim()) {
      newErrors.location = ERROR_MESSAGES.required.location;
      return newErrors;
    }

    if (!locationPattern.test(location.trim())) {
      newErrors.location =
        'Location must include both alphanumeric characters and special characters.';
      return newErrors;
    }

    if (!startDate) {
      newErrors.startDate = ERROR_MESSAGES.required.startDate;
      return newErrors;
    }

    if (!endDate) {
      newErrors.endDate = ERROR_MESSAGES.required.endDate;
      return newErrors;
    }

    if (startDate && endDate && startDate > endDate) {
      newErrors.dateRange = ERROR_MESSAGES.invalid.dateRange;
    }

    setErrors((prev) => ({ ...prev, ...newErrors }));
    return newErrors;
  };

  const handleCreateTournament = async () => {
    const val = validateForm();

    if (Object.keys(val).length > 0) {
      Object.values(val).forEach((message) => {
        toast.error(message);
        return;
      });
      return;
    }

    const userEmail = user?.email;

    if (!userEmail) {
      toast.error(ERROR_MESSAGES.required.email);
      return;
    }

    if (!startDate || !(startDate instanceof Date)) {
      toast.error(ERROR_MESSAGES.required.startDate);
      return;
    }

    if (!endDate || !(endDate instanceof Date)) {
      toast.error(ERROR_MESSAGES.required.endDate);
      return;
    }

    const requestBody = {
      email: userEmail.trim(),
      official_full_name: tournamentName.trim(),
      short_name: tournamentShortName.trim(),
      start_date: startDate,
      end_date: endDate,
      location,
      status: 'active'
    };

    try {
      await createTournament({ ...requestBody, token });
    } catch (error: any) {
      toast.error(error?.message);
    }
  };

  useEffect(() => {
    if (isSuccess) {
      toast.success('Tournament created successfully!');
      resetForm();
      router.push('/portal');
    }
  }, [isSuccess, router]);

  const handleInputBlur = (value: string, type: 'start' | 'end') => {
    if (!value.trim()) {
      if (type === 'start') {
        setStartDate(undefined);
        setStartInput('');
      } else {
        setEndDate(undefined);
        setEndInput('');
      }
      return;
    }

    const parsedDate = parse(value, 'MM/dd/yyyy', new Date());

    if (!isNaN(parsedDate.getTime())) {
      if (isPastDate(parsedDate)) {
        toast.error('Please select a valid date. Past dates are not allowed.');

        if (type === 'start') {
          setStartDate(undefined);
          setStartInput('');
        } else {
          setEndDate(undefined);
          setEndInput('');
        }
      } else {
        if (type === 'start') {
          setStartDate(parsedDate);
          setStartInput(parsedDate.toLocaleDateString());
        } else {
          setEndDate(parsedDate);
          setEndInput(parsedDate.toLocaleDateString());
        }
      }
    } else {
      setErrors((prev) => ({
        ...prev,
        [type === 'start' ? 'startDate' : 'endDate']: 'Invalid date format.'
      }));
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter') {
      handleCreateTournament();
    }
  };

  const isPastDate = (date: Date) => {
    return isBefore(date, new Date());
  };
  const isFormEmpty =
    !tournamentName &&
    !tournamentShortName &&
    !location &&
    !startDate &&
    !endDate;

  return (
    <div className="w-full max-w-[715px] py-5" onKeyDown={handleKeyPress}>
      <h2 className="mb-2 text-xl font-normal text-gray-800 md:mb-6">
        Create New Tournament
      </h2>
      <div className="space-y-4">
        <div>
          <Input
            type="text"
            label="Tournament Name"
            placeholder="Equestrian - Doha Tournament 2025"
            value={tournamentName}
            onChange={(e) => setTournamentName(e.target.value)}
            className={`mt-1 w-full bg-white ${
              errors.tournamentName && 'border-red-500'
            }`}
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
            value={tournamentShortName}
            onChange={(e) => setTournamentShortName(e.target.value)}
            className={`mt-1 w-full bg-white ${
              errors.tournamentShortName && 'border-red-500'
            }`}
          />
          <p className="mt-1 text-sm text-[#b6bdc9] ">
            Generated URL: /
            {tournamentShortName.toLowerCase().replace(/\s+/g, '-')}
          </p>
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
              const updatedLocation = e.target.value.replace(
                /[^a-zA-Z0-9\s,\-]/g,
                ''
              );

              // Prevent multiple consecutive special characters
              const cleanedLocation = updatedLocation.replace(
                /[-,\s]+/g,
                (match) => (match.length > 1 ? match[0] : match)
              );

              setLocation(cleanedLocation);

              if (errors.location) {
                setErrors((prev) => ({ ...prev, location: '' }));
              }

              // Validate format
              if (
                cleanedLocation &&
                !/^[a-zA-Z0-9].*[a-zA-Z0-9]$/.test(cleanedLocation)
              ) {
                setErrors((prev) => ({
                  ...prev,
                  location:
                    'Location must start and end with a letter or number'
                }));
              }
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
            value={startInput}
            onChange={(e) => setStartInput(e.target.value)}
            onBlur={(e) => handleInputBlur(e.target.value, 'start')}
            className={`w-full ${errors.startDate && 'border-red-500'}`}
          />
          <Input
            label="End Date *"
            placeholder="Sep 29, 2024"
            value={endInput}
            onChange={(e) => setEndInput(e.target.value)}
            onBlur={(e) => handleInputBlur(e.target.value, 'end')}
            className={`w-full ${errors.endDate && 'border-red-500'}`}
          />
        </div>
        <DateRangeSelector
          startDate={startDate}
          endDate={endDate}
          onDateChange={(newStartDate, newEndDate) => {
            setStartDate(newStartDate);
            setEndDate(newEndDate);
            setStartInput(newStartDate.toLocaleDateString());
            setEndInput(newEndDate.toLocaleDateString());
          }}
        />
      </div>
      <div className="mt-8 flex justify-end space-x-4">
        <Button
          variant="faded"
          disabled={isFormEmpty}
          onClick={() => setDiscardModal(true)}
        >
          Discard
        </Button>
        <Button
          onClick={handleCreateTournament}
          disabled={isPending}
          className="bg-maroon text-white hover:bg-darkmaroon"
        >
          {isPending ? <ButtonLoader /> : 'Create'}
        </Button>
      </div>
      <DiscardChangesModal
        isModalOpen={discardModal}
        closeModal={() => setDiscardModal(false)}
        handleDiscard={resetForm}
        tournament={true}
      />
    </div>
  );
};

export default CreateTournamentForm;
