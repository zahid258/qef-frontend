'use client';
import { CustomUser } from '@/auth.config';
import { Calendar } from '@/components/ui/calendar';
import { Input } from '@/components/ui/input';
import { useCreateTournament } from '@/react-query/hooks/tournament/useCreateTournament';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Switch } from '../ui/switch';

const DuplicateTournamentForm = ({ tableRowData }: any) => {
  const [startDate, setStartDate] = useState<Date | undefined>();
  const [endDate, setEndDate] = useState<Date | undefined>();
  const [tournamentName, setTournamentName] = useState('');
  const [tournamentShortName, setTournamentShortName] = useState('');
  const [location, setLocation] = useState('');

  const {
    name,
    location: rowLocation,
    startDate: rowStartDate,
    endDate: rowEndDate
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
          <div className="flex w-full gap-4 rounded-lg bg-white p-3 text-black">
            <div className="flex flex-col items-start justify-start gap-2">
              {[
                'Today',
                'Tomorrow',
                'Next Week',
                'Next Month',
                'Next Year'
              ].map((type) => (
                <button
                  key={type}
                  onClick={() => handlePredefinedDate(type)}
                  className="text-left"
                >
                  {type}
                </button>
              ))}
              <span className="text-left text-[16px]">
                - Days Starting Today
              </span>
            </div>
            <div className="flex">
              <Calendar
                selected={startDate ?? undefined}
                onSelect={setStartDate}
              />
              <Calendar selected={endDate ?? undefined} onSelect={setEndDate} />
            </div>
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
    </div>
  );
};

export default DuplicateTournamentForm;
