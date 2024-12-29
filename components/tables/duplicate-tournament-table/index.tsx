'use client';

import { Search, X } from 'lucide-react';
import { useSession } from 'next-auth/react';
import { useEffect, useRef, useState } from 'react';
import { CustomUser } from '@/auth.config';
import { Badge } from '@/components/ui/badge';
import { Table, TableHeaders } from '@/components/ui/table';
import { useGetAllTournaments } from '@/react-query/hooks/tournament/useGetAllTournaments';
import { formatDate } from '@/utils/formateDate';

const DuplicateTournamentTable = ({ onRowClick, tableRowData }: any) => {
  const [searchText, setSearchText] = useState('');
  const [searchActive, setSearchActive] = useState(false);
  const [selectedRow, setSelectedRow] = useState<any>(null);
  const [debouncedSearchText, setDebouncedSearchText] = useState(searchText);
  const [pageSize] = useState(10);
  const [currentPage] = useState(1);

  const searchInputRef = useRef<HTMLInputElement>(null);

  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const token = user?.token;
  const role = user?.role;
  const userId = user?.user_id;

  const { data } = useGetAllTournaments(
    token,
    userId,
    role,
    undefined,
    currentPage,
    pageSize,
    debouncedSearchText
  );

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

  const toggleSearch = () => {
    setSearchActive((prev) => !prev);
    setSearchText('');

    if (!searchActive) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 0);
    }
  };

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchText(searchText);
    }, 1000);

    return () => {
      clearTimeout(handler);
    };
  }, [searchText]);

  return (
    <div className="min-w-screen flex flex-col  items-end  rounded-xl bg-charcoal p-4">
      <div className="flex items-center space-x-4">
        {searchActive && (
          <input
            ref={searchInputRef}
            type="text"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="rounded-lg border border-gray-300 bg-white p-2.5 text-xs text-black outline-none md:p-[0.4rem] md:text-sm"
            placeholder="Search"
          />
        )}
        <button
          onClick={toggleSearch}
          className={`rounded-lg p-1.5 ${
            searchActive
              ? 'bg-maroon text-white'
              : 'bg-transparent text-gray-500'
          }`}
        >
          {searchActive ? <X /> : <Search />}
        </button>
      </div>
      <Table>
        <TableHeaders
          headers={[
            { title: 'Name of Tournament', className: 'text-left' },
            { title: 'Start Date', className: 'text-center' },
            { title: 'End Date', className: 'text-center' },
            { title: 'Location', className: 'text-center' },
            { title: 'Status', className: 'text-center' },
            { title: '', className: 'text-center' }
          ]}
        />
        <tbody className="overflow-y-auto">
          {filteredTournaments && filteredTournaments.length > 0 ? (
            filteredTournaments.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className={`cursor-pointer gap-4 border-b p-4 hover:bg-gray-100 ${
                  selectedRow === row.tournament_id && tableRowData
                    ? 'bg-gray-100'
                    : ''
                }`}
              >
                <td
                  onClick={() => handleRowClick(row)}
                  className="p-3 text-left text-[16px] font-normal leading-normal text-black "
                >
                  {row.official_full_name}
                </td>
                <td
                  onClick={() => handleRowClick(row)}
                  className="p-3 text-center text-[16px] font-normal leading-normal text-black "
                >
                  {formatDate(row.start_date)}
                </td>
                <td
                  onClick={() => handleRowClick(row)}
                  className="p-3 text-center text-[16px] font-normal leading-normal text-black "
                >
                  {formatDate(row.end_date)}
                </td>
                <td
                  onClick={() => handleRowClick(row)}
                  className="p-3 text-center text-[16px] font-normal leading-normal text-black "
                >
                  {row.location}
                </td>

                <td className="p-3">
                  <Badge
                    className={`mx-auto flex max-w-[100px] items-center justify-center rounded-lg border p-1 text-center text-[16px] font-normal leading-normal hover:!bg-none ${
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
                  </Badge>
                </td>
                <td className="max-w-[150px] text-ellipsis text-center text-[16px] font-normal leading-normal text-black" />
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
      </Table>
    </div>
  );
};

export default DuplicateTournamentTable;
