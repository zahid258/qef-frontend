'use client';
import { CustomUser } from '@/auth.config';
import { Input } from '@/components/ui/input';
import { useCreateTournament } from '@/react-query/hooks/tournament/useCreateTournament';
import { useDuplicateTournament } from '@/react-query/hooks/tournament/useDuplicateTournament';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import DateRangeSelector from '../date-range-picker-calander';
import CreateDuplicateTournamentModal from '../modal/create-duplicate-trournament-modal';
import { Switch } from '../ui/switch';
import { ERROR_MESSAGES } from '@/constants/errorMessage';

const DuplicateTournamentForm = ({
  tableRowData,
  modelOpen,
  checkValidation,
  setcheckValidation,
  setIsModalOpen
}: {
  tableRowData: any;
  modelOpen: boolean;
  checkValidation: boolean;
  setIsModalOpen: any;
  setcheckValidation: any;
}) => {
  const [startDate, setStartDate] = useState<Date | undefined>();
  const [endDate, setEndDate] = useState<Date | undefined>();
  const [tournamentName, setTournamentName] = useState('');
  const [tournamentShortName, setTournamentShortName] = useState('');
  const [location, setLocation] = useState('');
  const {
    tournament_id: tournamentId,
    official_full_name: name,
    location: rowLocation,
    start_date: rowStartDate,
    end_date: rowEndDate
  } = tableRowData;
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

  const resetForm = () => {
    setTournamentName('');
    setTournamentShortName('');
    setLocation('');
    setStartDate(undefined);
    setEndDate(undefined);
  };
  useEffect(() => {
    if (checkValidation) {
      const res = validateForm();
      console.log(res);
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
    setTournamentShortName(name);
    setLocation(rowLocation);
    setStartDate(new Date(rowStartDate));
    setEndDate(new Date(rowEndDate));
  }, [name, rowLocation, rowStartDate, rowEndDate]);

  const { mutate: createTournament } = useCreateTournament();

  const {
    mutateAsync: duplicate,
    isPending,
    isError,
    isSuccess
  } = useDuplicateTournament();

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    // Collect errors
    if (!tournamentName.trim()) {
      toast.error(ERROR_MESSAGES.required.tournamentName);
      return;
    }
    if (!tournamentShortName.trim()) {
      toast.error(ERROR_MESSAGES.required.tournamentShortName);
      return;
    }
    if (!location.trim()) {
      toast.error(ERROR_MESSAGES.required.location);
      return;
    }
    if (!startDate) {
      toast.error(ERROR_MESSAGES.required.startDate);
      return;
    }
    if (!endDate) {
      toast.error(ERROR_MESSAGES.required.endDate);
      return;
    }
    if (startDate && endDate && startDate >= endDate) {
      toast.error(ERROR_MESSAGES.invalid.dateRange);
      return;
    }

    return true;
  };

  const handleDuplicate = async () => {
    await duplicate({
      token,
      id: tournamentId,
      official_full_name: tournamentName,
      short_name: tournamentShortName,
      location,
      start_date: startDate?.toISOString(),
      end_date: endDate?.toISOString(),
      duplicateAccessZones: switches[0].check,
      duplicateRoleCategories: switches[1].check
    });

    router.push('/portal');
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
            className="mt-1 w-full bg-white"
            value={location}
            type="text"
            onChange={(e) => {
              // Replace spaces with dashes and remove numbers
              const updatedLocation = e.target.value
                .replace(/\s+/g, '-') // Replace spaces with dashes
                .replace(/[0-9]/g, ''); // Remove numbers
              setLocation(updatedLocation);
            }}
          />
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
    </div>
  );
};

export default DuplicateTournamentForm;
