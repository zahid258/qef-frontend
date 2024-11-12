'use client';
import { useTournament } from '@/context/TournamentContext';
import { IUserResponse } from '@/interface/users/mutliUsers';
import { useGetUsersByIds } from '@/react-query/hooks/users/useGetUsersByIds';
import {
  ChevronFirst,
  ChevronLast,
  ChevronLeft,
  ChevronRight,
  MinusCircle
} from 'lucide-react';
import { useEffect, useState } from 'react';

interface PrintMultipleTableProps {
  onRowClick: (user: IUserResponse) => void;
}

const PrintMultipleTable: React.FC<PrintMultipleTableProps> = ({
  onRowClick
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [userIds, setUserIds] = useState<string[]>([]);
  const [fetchedUsers, setFetchedUsers] = useState<IUserResponse[]>([]); // Store the fetched user data
  const { tournamentId } = useTournament();

  // Fetch user IDs from sessionStorage on component mount
  useEffect(() => {
    const storedUserIds = sessionStorage.getItem('selectedUserIds');
    if (storedUserIds) {
      setUserIds(JSON.parse(storedUserIds));
    }
  }, []);

  // Use hook to fetch user data based on user IDs and tournament ID
  const { data, isLoading, error } = useGetUsersByIds({
    token: 'token',
    userIds,
    tournamentId: String(tournamentId)
  });

  // When data is fetched, update the fetchedUsers state
  useEffect(() => {
    if (data?.users) {
      setFetchedUsers(data.users);
    }
  }, [data]);

  // Pagination setup
  const itemsPerPage = 10;
  const totalPages = Math.ceil((fetchedUsers.length || 0) / itemsPerPage);
  const usersToDisplay = (fetchedUsers || []).slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage((prev) => prev - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage((prev) => prev + 1);
  };

  const handleRemoveUser = (userId: string) => {
    setFetchedUsers((prevUsers) =>
      prevUsers.filter((user) => user.userId != userId)
    );
    setUserIds((prevIds) => prevIds.filter((id) => id != userId));
  };

  return (
    <div className="min-h-[84vh] rounded-lg bg-charcoal p-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-1">
          <button
            onClick={() => setCurrentPage(1)}
            disabled={currentPage === 1}
            className="rounded-full text-gray-600"
          >
            <ChevronFirst />
          </button>
          <button
            onClick={handlePrevPage}
            disabled={currentPage === 1}
            className="rounded-full text-gray-600"
          >
            <ChevronLeft />
          </button>
          <div className="rounded-full bg-pink-100 px-4 py-2 text-gray-800">
            {currentPage}
          </div>
          <button
            onClick={handleNextPage}
            disabled={currentPage === totalPages}
            className="rounded-full text-gray-600"
          >
            <ChevronRight />
          </button>
          <button
            onClick={() => setCurrentPage(totalPages)}
            disabled={currentPage === totalPages}
            className="rounded-full text-gray-600"
          >
            <ChevronLast />
          </button>
        </div>
        <p className="text-black">
          {currentPage} / {totalPages} ({fetchedUsers.length || 0} users)
        </p>
      </div>

      <div className="mt-6 rounded-xl border border-gray-300 bg-charcoal">
        <table className="min-w-full bg-charcoal">
          <thead>
            <tr className="font-medium uppercase text-gray-400">
              <th className="p-4 text-left">Registration ID & Name</th>
              <th className="p-4 text-center">Print Count</th>
              <th className="p-4 text-right"></th>
            </tr>
          </thead>
          <tbody>
            {usersToDisplay.length === 0 ? (
              <tr>
                <td colSpan={3} className="p-4 text-center text-gray-400">
                  No available users.
                </td>
              </tr>
            ) : (
              usersToDisplay.map((user) => (
                <tr
                  key={user.userId as React.Key}
                  className="border-t border-gray-300 hover:cursor-pointer hover:bg-gray-100"
                >
                  <td
                    className="p-4 text-gray-800"
                    onClick={(e) => {
                      if ((e.target as HTMLElement).closest('button')) return;
                      onRowClick(user);
                    }}
                  >
                    <div>{user.regNumber}</div>
                    <div>{user.name}</div>
                  </td>
                  <td className="p-4 text-center text-black">0</td>
                  <td className="p-4 text-center">
                    <MinusCircle
                      className="cursor-pointer rounded-full bg-red-500 text-white"
                      onClick={() => handleRemoveUser(String(user.userId))}
                    />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PrintMultipleTable;
