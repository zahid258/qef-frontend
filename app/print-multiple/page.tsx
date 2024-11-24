'use client';
import React, { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useSession } from 'next-auth/react';
import BadgeContainer from '@/components/badge-container';
import PrintMultipleTable from '@/components/tables/print-multiple-table';
import { useTournament } from '@/context/TournamentContext';
import { BadgeTemplate } from '@/interface/badges/getBadgeTemplates';
import { IUserResponse } from '@/interface/users/mutliUsers';
import { useGetAllBadgeTemplates } from '@/react-query/hooks/badges/useGetBadgeTemplates';
import { useGetUsersByIds } from '@/react-query/hooks/users/useGetUsersByIds';
import { CustomUser } from '@/auth.config';
import Header from '@/components/layout/header';

const SupervisorPrintMultipleBadges = () => {
  const [showBadgeContainer, setShowBadgeContainer] = useState(true);
  const [selectedUser, setSelectedUser] = useState<IUserResponse | null>();
  const [userIds, setUserIds] = useState<string[]>([]);
  const [fetchedUsers, setFetchedUsers] = useState<IUserResponse[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedTemplate, setSelectedTemplate] = useState<
    BadgeTemplate | undefined
  >();

  const { tournamentId } = useTournament();

  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const token = user?.token;

  useEffect(() => {
    const storedUserIds = sessionStorage.getItem('selectedUserIds');

    if (storedUserIds) {
      setUserIds(JSON.parse(storedUserIds));
    }
  }, []);

  const { data } = useGetUsersByIds({
    token,
    userIds,
    tournamentId: String(tournamentId)
  });

  useEffect(() => {
    if (data?.users) {
      setFetchedUsers(data.users);
      setSelectedUser(data.users[0]);
    }
  }, [data]);

  const { data: templates } = useGetAllBadgeTemplates(tournamentId, token);

  const handleUserClick = (user: IUserResponse) => {
    setSelectedUser(user);
    setShowBadgeContainer(true);
  };

  const handleCloseBadgeContainer = () => {
    setShowBadgeContainer(false);
    setSelectedUser(null);
  };

  const handleRemoveUser = (userId: string) => {
    setFetchedUsers((prevUsers) =>
      prevUsers.filter((user) => user.userId != userId)
    );
    setUserIds((prevIds) => prevIds.filter((id) => id != userId));

    if (selectedUser?.userId == userId) {
      setShowBadgeContainer(false);
    }
  };

  const handleTemplateChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedTemplateName = e.target.value;
    const selected = templates?.templates.find(
      (template) => template.template_name === selectedTemplateName
    );
    setSelectedTemplate(selected);
  };

  useEffect(() => {
    if (templates?.templates && templates.templates.length > 0) {
      setSelectedTemplate(templates.templates[0]);
    }
  }, [templates]);

  return (
    <div className="relative min-h-screen p-4 md:p-8">
      <div className="relative h-full rounded-xl bg-white/50 p-5 backdrop-blur-md md:p-10">
        <Header pageTitle="NovaLabs - Users List" />
        <div className="flex h-full w-full space-x-4 py-4">
          <div className="flex w-[60%] flex-col space-y-4">
            <h1 className="text-xl font-normal text-gray-900">
              Print Multiple User Badges
            </h1>

            <div className="relative w-full">
              <select
                className="w-full appearance-none rounded-lg border border-gray-300 bg-charcoal p-3 pt-6 text-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-300"
                value={selectedTemplate?.template_name || ''}
                onChange={handleTemplateChange}
              >
                <option value="" disabled>
                  Select a template
                </option>
                {templates?.templates.map((template, index) => (
                  <option key={index} value={template.template_name}>
                    {template.template_name}
                  </option>
                ))}
              </select>
              <label className="absolute left-3 top-2 text-sm text-gray-400">
                Badge Configuration
              </label>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
            </div>

            <PrintMultipleTable
              supervisor
              users={fetchedUsers}
              currentPage={currentPage}
              setCurrentPage={setCurrentPage}
              onRowClick={handleUserClick}
              onRemoveUser={handleRemoveUser}
            />
          </div>

          {showBadgeContainer && selectedUser && (
            <BadgeContainer
              onClose={handleCloseBadgeContainer}
              users={fetchedUsers}
              user={selectedUser}
              previewImage={selectedTemplate?.fields.logo}
              singleBadge={false}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default SupervisorPrintMultipleBadges;
