'use client';
import {
  ChevronFirst,
  ChevronLast,
  ChevronLeft,
  ChevronRight,
  MinusCircle
} from 'lucide-react';
import { useState } from 'react';

interface IUser {
  userId: string;
  regNumber: string;
  firstName: string;
  lastName: string;
}

interface PrintMultipleTableProps {
  onRowClick: (user: IUser) => void;
}

const PrintMultipleTable: React.FC<PrintMultipleTableProps> = ({
  onRowClick
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [users, setUsers] = useState<IUser[]>([
    { userId: '1', regNumber: 'REG001', firstName: 'John', lastName: 'Doe' },
    { userId: '2', regNumber: 'REG002', firstName: 'Jane', lastName: 'Smith' },
    {
      userId: '3',
      regNumber: 'REG003',
      firstName: 'Alice',
      lastName: 'Johnson'
    },
    { userId: '4', regNumber: 'REG004', firstName: 'Bob', lastName: 'Brown' }
  ]);

  const itemsPerPage = 10;
  const totalPages = Math.ceil(users.length / itemsPerPage);

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage((prev) => prev - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage((prev) => prev + 1);
  };

  const handleRemoveUser = (userId: string) => {
    setUsers((prevUsers) => prevUsers.filter((user) => user.userId !== userId));
  };

  const usersToDisplay = users.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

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
          {currentPage} / {totalPages} ({users.length} users)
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
                  key={user.userId}
                  className="border-t border-gray-300 hover:cursor-pointer hover:bg-gray-100"
                  onClick={(e) => {
                    if ((e.target as HTMLElement).closest('button')) return;
                    onRowClick(user);
                  }}
                >
                  <td className="p-4 text-gray-800">
                    <div>{user.regNumber}</div>
                    <div>
                      {user.firstName} {user.lastName}
                    </div>
                  </td>
                  <td className="p-4 text-center text-black">0</td>
                  <td className="p-4 text-center">
                    <MinusCircle
                      className="cursor-pointer rounded-full bg-red-500 text-white"
                      onClick={() => handleRemoveUser(user.userId)}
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
