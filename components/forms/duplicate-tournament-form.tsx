/* eslint-disable no-useless-escape */
/* eslint-disable max-lines */
'use client';
import { isBefore, parse } from 'date-fns';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { CustomUser } from '@/auth.config';
import { Input } from '@/components/ui/input';
import { ERROR_MESSAGES } from '@/constants/errorMessage';
import { useDuplicateTournament } from '@/react-query/hooks/tournament/useDuplicateTournament';
import { formatDate } from '@/utils/formateDate';
import DateRangeSelector from '../date-range-picker-calander';
import CreateDuplicateTournamentModal from '../modal/create-duplicate-trournament-modal';
import DiscardChangesModal from '../modal/discard-changes-modal';
import { Switch } from '../ui/switch';

const DuplicateTournamentForm = ({
  tableRowData,
  modelOpen,
  checkValidation,
  setcheckValidation,
  setIsModalOpen,
  discardModal,
  setDiscardModal,
  setIsDisable
}: {
  tableRowData: any;
  modelOpen: boolean;
  discardModal: boolean;
  setDiscardModal: any;
  checkValidation: boolean;
  setIsModalOpen: any;
  setcheckValidation: any;
  setIsDisable: any;
}) => {
  const [startDate, setStartDate] = useState<Date | undefined>();
  const [endDate, setEndDate] = useState<Date | undefined>();
  const [startInput, setStartInput] = useState('');
  const [endInput, setEndInput] = useState('');
  const [tournamentName, setTournamentName] = useState('');
  const [tournamentShortName, setTournamentShortName] = useState('');
  const [location, setLocation] = useState('');
  const {
    tournament_id: tournamentId,
    official_full_name: fullName,
    short_name: shName,
    location: rowLocation,
    start_date: rowStartDate,
    end_date: rowEndDate
  } = tableRowData;

  const name = `${fullName} copy`;
  const shortName = `${shName} copy`;

  const [switches, setSwitches] = useState([
    { id: 1, name: 'Duplicate Access Zones', check: true },
    {
      id: 2,
      name: 'Duplicate Role Categories and Sub-Role Categories',
      check: true
    },
    { id: 3, name: 'Duplicate Rider Default Settings', check: true }
  ]);

  const router = useRouter();
  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const token = user?.token;

  useEffect(() => {
    if (checkValidation) {
      const res = validateForm();

      if (!res) {
        setcheckValidation(false);
        return;
      }
      setIsModalOpen(true);
      setcheckValidation(false);
    }
  }, [checkValidation === true && modelOpen === false]);

  useEffect(() => {
    setTournamentName(name);
    setTournamentShortName(shortName);
    setLocation(rowLocation);
    setStartDate(new Date(rowStartDate));
    setEndDate(new Date(rowEndDate));
  }, [name, rowLocation, rowStartDate, rowEndDate]);

  const { mutateAsync: duplicate } = useDuplicateTournament();

  const validateForm = () => {
    let isValid = true;

    const locationPattern =
      /^(?=.*[a-zA-Z])(?=.*[^\s])[a-zA-Z0-9\s!@#$%^&*(),.?":{}|<>]+$/;

    if (!tournamentName.trim()) {
      toast.error(ERROR_MESSAGES.required.tournamentName);
      isValid = false;
    }

    if (!tournamentShortName.trim()) {
      toast.error(ERROR_MESSAGES.required.tournamentShortName);
      isValid = false;
    }

    if (!location.trim()) {
      toast.error(ERROR_MESSAGES.required.location);
      isValid = false;
    }

    if (!locationPattern.test(location.trim())) {
      toast.error(
        'Location must include both alphanumeric characters and special characters.'
      );
      isValid = false;
    }

    if (!startDate) {
      toast.error(ERROR_MESSAGES.required.startDate);
      isValid = false;
    }

    if (!endDate) {
      toast.error(ERROR_MESSAGES.required.endDate);
      isValid = false;
    }

    // Validate date format and range
    if (startDate && endDate) {
      try {
        const currentDate = new Date();
        currentDate.setHours(0, 0, 0, 0); // Reset time to start of day for fair comparison

        // Check if dates are in the future
        if (startDate < currentDate) {
          toast.error(ERROR_MESSAGES.invalid.pastDate);
          isValid = false;
        }

        if (endDate < currentDate) {
          toast.error(ERROR_MESSAGES.invalid.pastDate);
          isValid = false;
        }

        // Check if end date is after start date
        if (startDate >= endDate) {
          toast.error(ERROR_MESSAGES.invalid.dateRange);
          isValid = false;
        }
      } catch (error) {
        toast.error(ERROR_MESSAGES.invalid.dateFormat);
        isValid = false;
      }
    }

    return isValid;
  };

  const handleDuplicate = async () => {
    // Run validation first
    if (!validateForm()) {
      setIsModalOpen(false); // Close the modal if it's open
      return; // Exit early if validation fails
    }

    try {
      await duplicate({
        token,
        id: tournamentId,
        official_full_name: tournamentName.trim(),
        short_name: tournamentShortName.trim(),
        location,
        start_date: startDate?.toISOString(),
        end_date: endDate?.toISOString(),
        duplicateAccessZones: switches[0].check,
        duplicateRoleCategories: switches[1].check
      });

      toast.success('Tournament duplicated successfully');
      router.push('/portal');
    } catch (error: any) {
      toast.error(error?.message);
      setIsModalOpen(false);
    }
  };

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

    const isPastDate = (date: Date) => {
      return isBefore(date, new Date());
    };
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
      toast.error('Invalid date format. Use MM/DD/YYYY.');
    }
  };

  const handleSwitchChange = (id: number, checked: boolean) => {
    setSwitches((prev) =>
      prev.map((switchItem) =>
        switchItem.id === id ? { ...switchItem, check: checked } : switchItem
      )
    );
  };

  const closeModalFunc = () => {
    setIsModalOpen(false);
  };

  const handleDiscard = () => {
    setTournamentName('');
    setTournamentShortName('');
    setLocation('');
    setStartDate(undefined);
    setEndDate(undefined);
    setStartInput('');
    setEndInput('');
    setSwitches([
      { id: 1, name: 'Duplicate Access Zones', check: false },
      {
        id: 2,
        name: 'Duplicate Role Categories and Sub-Role Categories',
        check: false
      },
      { id: 3, name: 'Duplicate Rider Default Settings', check: false }
    ]);
    toast.success('Form fields have been cleared.');
    setDiscardModal(false);
  };
  const isFormEmpty =
    !tournamentName &&
    !tournamentShortName &&
    !location &&
    !startDate &&
    !endDate;

  useEffect(() => {
    if (isFormEmpty) {
      setIsDisable(true);
    } else {
      setIsDisable(false);
    }
  }, [isFormEmpty, setIsDisable, tournamentId]);

  return (
    <div className="w-full">
      <div className="flex w-full items-start justify-between gap-10">
        <div className="w-full max-w-[715px] space-y-4">
          <Input
            label="Tournament Name *"
            placeholder="Copy of Equestrian - Paralympic Games Paris 2024"
            className="mt-1 w-full bg-white"
            value={tournamentName}
            type="text"
            onChange={(e) => setTournamentName(e.target.value)}
          />
          <Input
            label="Tournament Short Name"
            placeholder="Copy of Paris Paralympics 2024"
            className="mt-1 w-full bg-white"
            value={tournamentShortName}
            type="text"
            onChange={(e) => setTournamentShortName(e.target.value)}
          />
          <Input
            label="Location"
            placeholder="Doha, Qatar"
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

              // Validate format
              if (
                cleanedLocation &&
                !/^[a-zA-Z0-9].*[a-zA-Z0-9]$/.test(cleanedLocation)
              ) {
                toast.error(
                  'Location must start and end with a letter or number'
                );
              }
            }}
          />
          <div className="flex gap-5">
            <Input
              label="Start Date *"
              placeholder="Oct 2, 2024"
              className="w-full bg-white"
              value={startInput || formatDate(startDate)}
              onChange={(e) => setStartInput(e.target.value)}
              onBlur={(e) => handleInputBlur(e.target.value, 'start')}
            />
            <Input
              label="End Date *"
              placeholder="Sep 29, 2024"
              className="w-full bg-white"
              value={endInput || formatDate(endDate)}
              onChange={(e) => setEndInput(e.target.value)}
              onBlur={(e) => handleInputBlur(e.target.value, 'end')}
            />
          </div>
          <div className="flex">
            <DateRangeSelector
              startDate={startDate || startInput}
              endDate={endDate || endInput}
              onDateChange={(newStartDate, newEndDate) => {
                setStartDate(newStartDate);
                setEndDate(newEndDate);
                setStartInput(newStartDate.toLocaleDateString());
                setEndInput(newEndDate.toLocaleDateString());
              }}
            />
          </div>
        </div>
        <div className="flex w-full max-w-[661px] flex-col gap-4 text-black">
          {switches.map((item) => (
            <div
              key={item.id}
              className="flex h-[59px] w-full items-center justify-between rounded-[8px] bg-white p-2"
            >
              <p className="text-[16px] font-normal leading-normal">
                {item.name}
              </p>
              <Switch
                checked={item.check}
                onCheckedChange={(checked) =>
                  handleSwitchChange(item.id, checked)
                }
              />
            </div>
          ))}
        </div>
      </div>

      <CreateDuplicateTournamentModal
        isModalOpen={modelOpen}
        closeModal={closeModalFunc}
        onDuplicate={handleDuplicate}
      />
      <DiscardChangesModal
        isModalOpen={discardModal}
        closeModal={() => {
          setDiscardModal(false);
        }}
        handleDiscard={handleDiscard}
        tournament={true}
      />
    </div>
  );
};

export default DuplicateTournamentForm;
