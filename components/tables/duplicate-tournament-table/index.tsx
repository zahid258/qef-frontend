'use client';
import { Search, X } from 'lucide-react';
import { useRef, useState } from 'react';

const DuplicateTournamentTable = ({ onRowClick }: any) => {
  const [searchText, setSearchText] = useState('');
  const [selectedRow, setSelectedRow] = useState<any>(null);

  const searchInputRef = useRef<HTMLInputElement>(null);

  const TABLE_HEADERS = [
    { label: 'Name of Tournament', className: 'max-w-[474px] text-start' },
    { label: 'Start Date', className: 'max-w-[150px] text-center' },
    { label: 'End Date', className: 'max-w-[150px] text-center' },
    { label: 'Location', className: 'max-w-[150px] text-center' },
    { label: 'Status', className: 'max-w-[150px] text-center' },
    { label: '', className: 'max-w-[150px] text-center' }
  ];

  const TABLE_BODY = [
    {
      id: 1,
      name: 'Equestrian - Paralympic Games Paris 2024',
      startDate: '2024-11-01',
      endDate: '2022-11-10',
      location: 'Daha Qatar',
      status: 0
    },
    {
      id: 2,
      name: 'CHI AL SHAQAB Presented by Longines',
      startDate: '2024-12-05',
      endDate: '2024-12-15',
      location: 'Daha Qatar',
      status: 1
    },
    {
      id: 3,
      name: 'CHI AL SHAQAB Presented by Longines',
      startDate: '2024-12-05',
      endDate: '2021-12-15',
      location: 'Daha Qatar',
      status: 2
    }
  ];

  const STATUS_MAP = {
    0: 'Completed',
    1: 'Scheduled',
    2: 'Active'
  } as const;

  const handleRowClick = (rowData: any) => {
    setSelectedRow(rowData.id);
    if (onRowClick) {
      onRowClick(rowData);
    }
  };

  // Filter the table rows based on the search text
  const filteredRows = TABLE_BODY.filter((row) =>
    row.name.toLowerCase().includes(searchText.toLowerCase())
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
            <tr className="flex items-center justify-between gap-4 border border-b p-3">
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
            {filteredRows.length > 0 ? (
              filteredRows.map((row, rowIndex) => (
                <tr
                  key={rowIndex}
                  onClick={() => handleRowClick(row)}
                  className={`flex h-[61.7px] w-full cursor-pointer items-center justify-between gap-4 border-b p-3 hover:bg-gray-100 ${
                    selectedRow === row.id ? 'bg-gray-100' : ''
                  }`}
                >
                  <td className="w-full max-w-[474px] text-ellipsis text-left text-[16px] font-normal leading-normal text-black">
                    {row.name}
                  </td>
                  <td className="w-full max-w-[150px] text-ellipsis text-center text-[16px] font-normal leading-normal text-black">
                    {row.startDate}
                  </td>
                  <td className="w-full max-w-[150px] text-ellipsis text-center text-[16px] font-normal leading-normal text-black">
                    {row.endDate}
                  </td>
                  <td className="w-full max-w-[150px] text-ellipsis text-center text-[16px] font-normal leading-normal text-black">
                    {row.location}
                  </td>
                  <td
                    className={`w-full max-w-[150px] text-ellipsis rounded-xl border p-2 py-3 text-center text-[16px] font-normal leading-normal ${
                      row.status === 0
                        ? 'border-black bg-gray-400 text-black'
                        : row.status === 1
                        ? 'border-gold bg-[#CF951740] text-gold'
                        : row.status === 2
                        ? 'border-[#3EAA9C] bg-[#4DD4C340] text-[#3EAA9C]'
                        : null
                    }`}
                  >
                    {STATUS_MAP[row.status as keyof typeof STATUS_MAP]}
                  </td>
                  <td className="w-full max-w-[150px] text-ellipsis text-center text-[16px] font-normal leading-normal text-black"></td>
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
