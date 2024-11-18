'use client';
import { CustomUser } from '@/auth.config';
import { Input } from '@/components/ui/input';
import { useCreateTournament } from '@/react-query/hooks/tournament/useCreateTournament';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Switch } from '../ui/switch';
import DateRangeSelector from '../date-range-picker-calander';
import { useDuplicateTournament } from '@/react-query/hooks/tournament/useDuplicateTournament';
import { Button } from '@/components/ui/button';
import CreateDuplicateTournamentModal from '../modal/create-duplicate-trournament-modal';

const DuplicateTournamentForm = ({
  tableRowData,
  modelOpen
}: {
  tableRowData: any;
  modelOpen: boolean;
}) => {
  const [startDate, setStartDate] = useState<Date | undefined>();
  const [endDate, setEndDate] = useState<Date | undefined>();
  const [tournamentName, setTournamentName] = useState('');
  const [tournamentShortName, setTournamentShortName] = useState('');
  const [location, setLocation] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    setIsModalOpen(modelOpen);
  }, [modelOpen]);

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

  const handleDuplicate = async () => {
    if (!tournamentName || !startDate || !endDate) {
      toast.error('Please fill out all required fields.');
      return;
    }

    await duplicate({
      token,
      id: tournamentId,
      official_full_name: tournamentName,
      short_name: tournamentShortName,
      location,
      start_date: startDate.toISOString(),
      end_date: endDate.toISOString(),
      duplicateAccessZones: switches[0].check,
      duplicateRoleCategories: switches[1].check
    });

    router.push('/portal');
  };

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
      status: 'active',
      token
    };

    createTournament(requestBody);
  };

  const handleSwitchChange = (id: number, checked: boolean) => {
    setSwitches((prev) =>
      prev.map((switchItem) =>
        switchItem.id === id ? { ...switchItem, check: checked } : switchItem
      )
    );
  };

  const handlePredefinedDate = (type: string) => {
    const today = new Date();
    let newStartDate: Date;
    let newEndDate: Date;

    switch (type) {
      case 'Today':
        newStartDate = today;
        newEndDate = today;
        break;
      case 'Tomorrow':
        newStartDate = today;
        newEndDate = new Date(today.setDate(today.getDate() + 1));
        break;
      case 'Next Week':
        newStartDate = today;
        newEndDate = new Date(today.setDate(today.getDate() + 7));
        break;
      case 'Next Month':
        newStartDate = today;
        newEndDate = new Date(today.setMonth(today.getMonth() + 1));
        break;
      case 'Next Year':
        newStartDate = today;
        newEndDate = new Date(today.setFullYear(today.getFullYear() + 1));
        break;
      default:
        newStartDate = today;
        newEndDate = today;
    }

    setStartDate(newStartDate);
    setEndDate(newEndDate);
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
            onChange={(e) => setTournamentName(e.target.value)}
          />
          <Input
            label="Tournament Short Name"
            placeholder="Copy of Paris Paralympics 2024"
            className="mt-1 w-full bg-white"
            value={tournamentShortName}
            onChange={(e) => setTournamentShortName(e.target.value)}
          />
          <Input
            label="Location"
            placeholder="Doha, Qatar"
            className="mt-1 w-full bg-white"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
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
        <div className="flex w-full max-w-[661px] flex-col gap-4">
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
        isModalOpen={isModalOpen}
        closeModal={closeModalFunc}
        onDuplicate={handleDuplicate}
      />
    </div>
  );
};

export default DuplicateTournamentForm;
