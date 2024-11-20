'use client';
import { CustomUser } from '@/auth.config';
import { Badge } from '@/components/ui/badge';
import { useGetAllTournaments } from '@/react-query/hooks/tournament/useGetAllTournaments';
import { formatDate } from '@/utils/formateDate';
import { Search, X } from 'lucide-react';
import { useSession } from 'next-auth/react';
import { useRef, useState } from 'react';

const DuplicateTournamentTable = ({ onRowClick }: any) => {
  const [searchText, setSearchText] = useState('');
  const [selectedRow, setSelectedRow] = useState<any>(null);

  const searchInputRef = useRef<HTMLInputElement>(null);

  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const token = user?.token;
  const role = user?.role;
  const userId = user?.user_id;

  const { data, isLoading, isError, isSuccess } = useGetAllTournaments(
    token,
    userId,
    role
  );

  const TABLE_HEADERS = [
    { label: 'Name of Tournament', className: ' text-left' },
    { label: 'Start Date', className: ' text-center' },
    { label: 'End Date', className: ' text-center' },
    { label: 'Location', className: ' text-center' },
    { label: 'Status', className: ' text-center' },
    { label: '', className: ' text-center' }
  ];

  const handleRowClick = (row: any) => {
    setSelectedRow(row.tournament_id);
    if (onRowClick) {
      onRowClick(row);
    }
  };
  const datacoming = [
    {
      tournament_id: 1,
      official_full_name: 'ali',
      start_date: '21/1/2023',
      end_date: '24/1/2023',
      location: 'dubai',
      status: 'active'
    }
  ];
  // Sort tournaments by latest first (e.g., descending `start_date`)
  const sortedTournaments = data?.tournaments?.sort(
    (a, b) =>
      new Date(b.start_date).getTime() - new Date(a.start_date).getTime()
  );

  // Filter sorted tournaments based on search text
  const filteredTournaments = sortedTournaments?.filter((row) =>
    row.official_full_name.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <div className="min-w-screen flex min-h-screen  flex-col justify-end gap-y-3 rounded-xl bg-charcoal p-4">
      <div className="relative flex w-full max-w-[393px] items-center gap-2 self-end rounded-[8px] bg-white px-2">
        <Search className="text-maroon" />
        <input
          ref={searchInputRef}
          type="text"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          placeholder="Search Tournament Name..."
          className="w-full max-w-[345px] rounded-lg bg-white py-2 pr-8 text-sm text-gray-800 placeholder-gray-400 outline-none focus:border-maroon"
        />
        {searchText && (
          <button
            onClick={() => setSearchText('')}
            className="absolute right-3 text-gray-500"
          >
            <X />
          </button>
        )}
      </div>
      <div className="flex-shrink-0 flex-grow basis-0 rounded-xl border">
        <table className="min-w-full">
          <thead>
            <tr className=" border-b border-gray-300  uppercase text-gray-400">
              {TABLE_HEADERS.map((header, index) => (
                <th
                  key={index}
                  className={` p-3   font-normal leading-normal ${header.className}`}
                >
                  {header.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="overflow-y-auto">
            {filteredTournaments && filteredTournaments.length > 0 ? (
              filteredTournaments.map((row, rowIndex) => (
                <tr
                  key={rowIndex}
                  onClick={() => handleRowClick(row)}
                  className={` cursor-pointer  gap-4 border-b p-4  hover:bg-gray-100 ${
                    selectedRow === row.tournament_id ? 'bg-gray-100' : ''
                  }`}
                >
                  <td className=" p-3  text-left text-[16px] font-normal leading-normal text-black">
                    {row.official_full_name}
                  </td>
                  <td className=" p-3  text-center text-[16px] font-normal leading-normal text-black">
                    {formatDate(row.start_date)}
                  </td>
                  <td className=" p-3  text-center text-[16px] font-normal leading-normal text-black">
                    {formatDate(row.end_date)}
                  </td>
                  <td className=" p-3  text-center text-[16px] font-normal leading-normal text-black">
                    {row.location}
                  </td>

                  <td className="p-3">
                    <Badge
                      className={` mx-auto flex max-w-[100px] items-center justify-center   rounded-lg border p-1 text-center text-[16px] font-normal leading-normal hover:!bg-none ${
                        row.status === 'disabled'
                          ? 'border-black  bg-gray-400 text-black'
                          : row.status === 'active'
                          ? 'border-[#3EAA9C] bg-[#4DD4C340] text-[#3EAA9C]'
                          : row.status === ''
                          ? 'border-gold bg-[#CF951740] text-gold'
                          : null
                      }`}
                    >
                      {row.status}
                    </Badge>
                  </td>
                  <td className=" max-w-[150px] text-ellipsis text-center text-[16px] font-normal leading-normal text-black"></td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="py-4 text-center text-gray-500">
                  No tournaments found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DuplicateTournamentTable;
