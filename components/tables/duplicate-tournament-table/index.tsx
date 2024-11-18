'use client';
import { useGetAllTournaments } from '@/react-query/hooks/tournament/useGetAllTournaments';
import { formatDate } from '@/utils/formateDate';
import { Search, X } from 'lucide-react';
import { useRef, useState } from 'react';

const DuplicateTournamentTable = ({ onRowClick }: any) => {
  const [searchText, setSearchText] = useState('');
  const [selectedRow, setSelectedRow] = useState<any>(null);

  const searchInputRef = useRef<HTMLInputElement>(null);

  const { data, isLoading, isError } = useGetAllTournaments();

  const TABLE_HEADERS = [
    { label: 'Name of Tournament', className: 'max-w-[474px] text-start' },
    { label: 'Start Date', className: 'max-w-[150px] text-center' },
    { label: 'End Date', className: 'max-w-[150px] text-center' },
    { label: 'Location', className: 'max-w-[150px] text-center' },
    { label: 'Status', className: 'max-w-[150px] text-center' }
  ];

  const handleRowClick = (row: any) => {
    setSelectedRow(row.tournament_id);
    if (onRowClick) {
      onRowClick(row);
    }
  };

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
    <div className="flex h-[100%] max-w-[1416px] flex-col justify-end gap-y-3 rounded-xl bg-charcoal p-4">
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
            <tr className="flex h-[61.7px] items-center justify-start gap-4 border-b p-3">
              {TABLE_HEADERS.map((header, index) => (
                <th
                  key={index}
                  className={`w-full text-[14px] font-normal uppercase leading-normal !text-gray-400 ${header.className}`}
                >
                  {header.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredTournaments && filteredTournaments.length > 0 ? (
              filteredTournaments.map((row, rowIndex) => (
                <tr
                  key={rowIndex}
                  onClick={() => handleRowClick(row)}
                  className={`flex h-[61.7px] w-full cursor-pointer items-center justify-start gap-4 border-b p-3 hover:bg-gray-100 ${
                    selectedRow === row.tournament_id ? 'bg-gray-100' : ''
                  }`}
                >
                  <td className="w-full max-w-[474px] text-ellipsis text-left text-[16px] font-normal leading-normal text-black">
                    {row.official_full_name}
                  </td>
                  <td className="w-full max-w-[150px] text-ellipsis text-center text-[16px] font-normal leading-normal text-black">
                    {formatDate(row.start_date)}
                  </td>
                  <td className="w-full max-w-[150px] text-ellipsis text-center text-[16px] font-normal leading-normal text-black">
                    {formatDate(row.end_date)}
                  </td>
                  <td className="w-full max-w-[150px] text-ellipsis text-center text-[16px] font-normal leading-normal text-black">
                    {row.location}
                  </td>
                  <td
                    className={`w-full max-w-[150px] text-ellipsis rounded-xl border p-2 py-3 text-center text-[16px] font-normal leading-normal ${
                      row.status === 'disabled'
                        ? 'border-black bg-gray-400 text-black'
                        : row.status === 'active'
                        ? 'border-[#3EAA9C] bg-[#4DD4C340] text-[#3EAA9C]'
                        : row.status === ''
                        ? 'border-gold bg-[#CF951740] text-gold'
                        : null
                    }`}
                  >
                    {row.status}
                  </td>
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
