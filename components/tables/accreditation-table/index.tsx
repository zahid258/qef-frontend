'use client';
import {
  ChevronFirst,
  ChevronLast,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { Table, TableHeaders } from '@/components/ui/table';
import { formatDate } from '@/utils/formateDate';

type AccreditationTableProps = {
  onStatusClick: (status: string, id: any) => void;
  tournaments: any;
  activeModal: string | null;
  pageSize: number;
  setPageSize: (size: number) => void;
  currentPage: number;
  setCurrentPage: (size: number) => void;
  totaltournaments: number;
};

const AccreditationTable = ({
  onStatusClick,
  tournaments,
  activeModal,
  pageSize,
  setPageSize,
  currentPage,
  setCurrentPage,
  totaltournaments
} 
: AccreditationTableProps) => {
  const totalPages = Math.ceil(tournaments.length / pageSize);

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  return (
    <div>
      <div
        className={` rounded-xl ${
          activeModal && 'min-h-screen'
        }  bg-charcoal p-5`}
      >
        {/* Pagination Controls */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1">
            <button
              onClick={() => setCurrentPage(1)}
              disabled={currentPage === 1}
              className={`rounded-full text-gray-600 ${
                currentPage === 1 ? 'opacity-50' : ''
              }`}
            >
              <ChevronFirst className="size-5" />
            </button>
            <button
              onClick={handlePrevPage}
              disabled={currentPage === 1}
              className={`rounded-full text-gray-600 ${
                currentPage === 1 ? 'opacity-50' : ''
              }`}
            >
              <ChevronLeft className="size-5" />
            </button>
            <div className="rounded-full bg-pink-100 px-4 py-2 text-gray-800">
              {currentPage}
            </div>
            <button
              onClick={handleNextPage}
              disabled={currentPage === totalPages}
              className={`rounded-full text-gray-600 ${
                currentPage === totalPages ? 'opacity-50' : ''
              }`}
            >
              <ChevronRight className="size-5" />
            </button>
            <button
              onClick={() => setCurrentPage(totalPages)}
              disabled={currentPage === totalPages}
              className={`rounded-full text-gray-600 ${
                currentPage === totalPages ? 'opacity-50' : ''
              }`}
            >
              <ChevronLast className="size-5" />
            </button>
          </div>

          <div className="flex gap-4">
            <p className="text-black">
              page {currentPage} of {totalPages}
            </p>
            <p className="text-black">
              tournaments {tournaments.length} out of {totaltournaments}
            </p>

            <select
              value={pageSize}
              onChange={(e) => setPageSize(Number(e.target.value))}
              className="ml-4 rounded border p-2"
            >
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <Table>
          <TableHeaders
            headers={[
              { title: 'Name of Tournament', className: 'text-left' },
              { title: 'Start Date', className: 'text-center' },
              { title: 'End Date', className: 'text-center' },
              { title: 'Location', className: 'text-center' },
              { title: 'Status', className: 'text-center w-5' }
            ]}
          />

          <tbody>
            {tournaments?.map((tournament: any) => (
              <tr
                key={tournament.id}
                className=" border-b border-gray-300 hover:bg-gray-100"
              >
                <td
                  className="cursor-pointer p-4 text-gray-800"
                  onClick={() => {
                    onStatusClick(tournament.status, tournament.tournament_id);
                  }}
                >
                  {tournament.official_full_name}
                </td>
                <td
                  className="cursor-pointer p-4 text-center text-gray-800"
                  onClick={() => {
                    onStatusClick(tournament.status, tournament.tournament_id);
                  }}
                >
                  {formatDate(tournament.start_date)}
                </td>
                <td
                  className="cursor-pointer p-4 text-center text-gray-800"
                  onClick={() => {
                    onStatusClick(tournament.status, tournament.tournament_id);
                  }}
                >
                  {formatDate(tournament.end_date)}
                </td>
                <td
                  className="cursor-pointer p-4 text-center text-gray-800"
                  onClick={() => {
                    onStatusClick(tournament.status, tournament.tournament_id);
                  }}
                >
                  {tournament.location}
                </td>
                <td className="p-3 text-center">
                  {tournament?.status?.toLowerCase() === 'disabled' ? (
                    <span className="inline-block min-w-[100px] rounded-xl border  border-[#3EAA9C] bg-[#4DD4C340] px-3 py-1 text-[14px] font-normal text-[#3EAA9C]">
                      Disabled
                    </span>
                  ) : tournament?.status?.toLowerCase() === 'active' ? (
                    <span className="inline-block min-w-[100px] rounded-xl border  border-[#3EAA9C] bg-[#4DD4C340] px-3 py-1 text-[14px] font-normal text-[#3EAA9C]">
                      Active
                    </span>
                  ) : tournament?.status?.toLowerCase() === 'scheduled' ? (
                    <span className="inline-block min-w-[100px] rounded-xl border border-[#A67712] bg-lightYellow px-3 py-1 text-[14px] font-normal text-gold">
                      Scheduled
                    </span>
                  ) : (
                    <span className="inline-block min-w-[100px] rounded-xl border border-black bg-gray-100 px-3 py-1 text-[14px] font-normal text-black">
                      Completed
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
    </div>
  );
};

export default AccreditationTable;
