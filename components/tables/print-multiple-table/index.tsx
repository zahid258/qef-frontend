/* eslint-disable max-lines */
'use client';
import {
  ChevronFirst,
  ChevronLast,
  ChevronLeft,
  ChevronRight,
  MinusCircle
} from 'lucide-react';
import Image from 'next/image';
import React from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { Table, TableHeaders } from '@/components/ui/table';
import { IUserResponse } from '@/interface/users/mutliUsers';
import RedUser from '@/public/red_user.svg';

interface PrintMultipleTableProps {
  supervisor?: boolean;
  users: IUserResponse[];
  currentPage: number;
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
  onRowClick: (user: IUserResponse) => void;
  onRemoveUser: (userId: string) => void;
}

const PrintMultipleTable: React.FC<PrintMultipleTableProps> = ({
  users,
  currentPage,
  setCurrentPage,
  onRowClick,
  onRemoveUser,
  supervisor
}) => {
  const [itemsPerPage, setItemsPerPage] = React.useState(10);
  const [totalPages, setTotalPages] = React.useState(
    Math.ceil(users.length / itemsPerPage)
  );
  const usersToDisplay = users.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const goToPreviousPage = () => {
    if (currentPage > 1) setCurrentPage((prev) => prev - 1);
  };

  const goToNextPage = () => {
    if (currentPage < totalPages) setCurrentPage((prev) => prev + 1);
  };

  const goToLastPage = () => {
    setCurrentPage(totalPages);
  };

  return (
    <div className="flex h-[80vh] flex-col rounded-lg bg-charcoal p-5">
      <div className="flex items-center justify-between">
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
              onClick={goToPreviousPage}
              disabled={currentPage === 1}
              className="rounded-full text-gray-600"
            >
              <ChevronLeft />
            </button>
            {[...Array(totalPages)].map((_, index) => {
              const pageNumber = index + 1;

              if (
                pageNumber === 1 ||
                pageNumber === totalPages ||
                (pageNumber >= currentPage - 1 && pageNumber <= currentPage + 1)
              ) {
                return (
                  <button
                    key={pageNumber}
                    onClick={() => setCurrentPage(pageNumber)}
                    className={`rounded-full px-4 py-2 ${
                      currentPage === pageNumber
                        ? 'bg-pink-100 text-gray-800'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {pageNumber}
                  </button>
                );
              } else if (
                (pageNumber === currentPage - 2 && pageNumber > 2) ||
                (pageNumber === currentPage + 2 && pageNumber < totalPages - 1)
              ) {
                return (
                  <span key={pageNumber} className="px-2 text-gray-600">
                    ...
                  </span>
                );
              }
              return null;
            })}
            <button
              onClick={goToNextPage}
              disabled={currentPage === totalPages}
              className="rounded-full text-gray-600"
            >
              <ChevronRight />
            </button>
            <button
              onClick={goToLastPage}
              disabled={currentPage === totalPages}
              className="rounded-full text-gray-600"
            >
              <ChevronLast />
            </button>
          </div>
        </div>

        <div className="flex gap-4">
          <div className="flex h-8 items-center">
            <span className="flex items-center gap-2 text-black">
              <Image src={RedUser} alt="Users" className="h-4 w-4" />
              {usersToDisplay.length} out of {users.length}
            </span>
          </div>
          <p className="flex h-8 items-center text-black">
            page {currentPage} of {totalPages}
          </p>
          <div className="flex h-8 items-center gap-2">
            <span className="text-gray-600">Show</span>
            <Select
              value={String(itemsPerPage)}
              onValueChange={(value) => {
                const newPageSize = Number(value);
                setItemsPerPage(newPageSize);
                setCurrentPage(1);
                setTotalPages(Math.ceil(users.length / newPageSize));
              }}
            >
              <SelectTrigger className="h-8 w-[70px] border-gray-200 bg-white text-black">
                <SelectValue placeholder="50" />
              </SelectTrigger>
              <SelectContent className="bg-white text-gray-900">
                <SelectItem value="10" className="hover:bg-gray-100">
                  10
                </SelectItem>
                <SelectItem value="20" className="hover:bg-gray-100">
                  20
                </SelectItem>
                <SelectItem value="50" className="hover:bg-gray-100">
                  50
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="mt-4 flex-1 overflow-y-auto">
        <Table>
          <TableHeaders
            headers={[
              {
                title: supervisor ? 'full name' : 'Registration ID & Name',
                className: 'text-left sticky top-0 bg-charcoal'
              },
              {
                title: 'Print Count',
                className: 'text-center sticky top-0 bg-charcoal'
              },
              { title: '', className: 'text-right sticky top-0 bg-charcoal' }
            ]}
          />
          <tbody>
            {usersToDisplay.length === 0 ? (
              <tr>
                <td colSpan={3} className="p-4 text-center text-gray-400">
                  No available People.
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
                    onClick={() => onRowClick(user)}
                  >
                    <div>{user.regNumber}</div>
                    <div>{user.name}</div>
                  </td>
                  <td className="p-4 text-center text-black">
                    {user.printCount}
                  </td>
                  <td className="p-4 text-center">
                    <MinusCircle
                      className="cursor-pointer rounded-full bg-red-500 text-white"
                      onClick={() => onRemoveUser(String(user.userId))}
                    />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </Table>
        <div className="mt-4">
          <div className="flex items-center justify-between">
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
                  onClick={goToPreviousPage}
                  disabled={currentPage === 1}
                  className="rounded-full text-gray-600"
                >
                  <ChevronLeft />
                </button>
                {[...Array(totalPages)].map((_, index) => {
                  const pageNumber = index + 1;

                  if (
                    pageNumber === 1 ||
                    pageNumber === totalPages ||
                    (pageNumber >= currentPage - 1 &&
                      pageNumber <= currentPage + 1)
                  ) {
                    return (
                      <button
                        key={pageNumber}
                        onClick={() => setCurrentPage(pageNumber)}
                        className={`rounded-full px-4 py-2 ${
                          currentPage === pageNumber
                            ? 'bg-pink-100 text-gray-800'
                            : 'text-gray-600 hover:bg-gray-100'
                        }`}
                      >
                        {pageNumber}
                      </button>
                    );
                  } else if (
                    (pageNumber === currentPage - 2 && pageNumber > 2) ||
                    (pageNumber === currentPage + 2 &&
                      pageNumber < totalPages - 1)
                  ) {
                    return (
                      <span key={pageNumber} className="px-2 text-gray-600">
                        ...
                      </span>
                    );
                  }
                  return null;
                })}
                <button
                  onClick={goToNextPage}
                  disabled={currentPage === totalPages}
                  className="rounded-full text-gray-600"
                >
                  <ChevronRight />
                </button>
                <button
                  onClick={goToLastPage}
                  disabled={currentPage === totalPages}
                  className="rounded-full text-gray-600"
                >
                  <ChevronLast />
                </button>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-8 items-center">
                <span className="flex items-center gap-2 text-black">
                  <Image src={RedUser} alt="Users" className="h-4 w-4" />
                  {usersToDisplay.length} out of {users.length}
                </span>
              </div>
              <p className="flex h-8 items-center text-black">
                page {currentPage} of {totalPages}
              </p>
              <div className="flex h-8 items-center gap-2">
                <span className="text-gray-600">Show</span>
                <Select
                  value={String(itemsPerPage)}
                  onValueChange={(value) => {
                    const newPageSize = Number(value);
                    setItemsPerPage(newPageSize);
                    setCurrentPage(1);
                    setTotalPages(Math.ceil(users.length / newPageSize));
                  }}
                >
                  <SelectTrigger className="h-8 w-[70px] border-gray-200 bg-white text-black">
                    <SelectValue placeholder="50" />
                  </SelectTrigger>
                  <SelectContent className="bg-white text-gray-900">
                    <SelectItem value="10" className="hover:bg-gray-100">
                      10
                    </SelectItem>
                    <SelectItem value="20" className="hover:bg-gray-100">
                      20
                    </SelectItem>
                    <SelectItem value="50" className="hover:bg-gray-100">
                      50
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrintMultipleTable;
