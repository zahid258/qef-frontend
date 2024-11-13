'use client';
import BadgeContainer from '@/components/badge-container';
import PrintMultipleTable from '@/components/tables/print-multiple-table';
import { useTournament } from '@/context/TournamentContext';
import { BadgeTemplate } from '@/interface/badges/getBadgeTemplates';
import { IUserResponse } from '@/interface/users/mutliUsers';
import { useGetAllBadgeTemplates } from '@/react-query/hooks/badges/useGetBadgeTemplates';
import { useGetUsersByIds } from '@/react-query/hooks/users/useGetUsersByIds';
import { useEffect, useState } from 'react';

const PrintMultipleBadges = () => {
  const [showBadgeContainer, setShowBadgeContainer] = useState(true);
  const [selectedUser, setSelectedUser] = useState<IUserResponse | null>();
  const [userIds, setUserIds] = useState<string[]>([]);
  const [fetchedUsers, setFetchedUsers] = useState<IUserResponse[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedTemplate, setSelectedTemplate] = useState<
    BadgeTemplate | undefined
  >();

  const { tournamentId } = useTournament();

  // Fetch user IDs from sessionStorage on component mount
  useEffect(() => {
    const storedUserIds = sessionStorage.getItem('selectedUserIds');
    if (storedUserIds) {
      setUserIds(JSON.parse(storedUserIds));
    }
  }, []);

  // Fetch users by IDs
  const { data, isLoading, error } = useGetUsersByIds({
    token: 'token',
    userIds,
    tournamentId: String(tournamentId)
  });

  useEffect(() => {
    if (data?.users) {
      setFetchedUsers(data.users);
      setSelectedUser(data.users[0]);
    }
  }, [data]);

  const { data: templates } = useGetAllBadgeTemplates(tournamentId);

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
    <div className="flex h-screen w-full flex-grow space-x-4 ps-6">
      <div className="w-[60%] max-w-[60%] flex-grow">
        <h1 className="text-xl font-semibold text-gray-900">
          Print Multiple User Badges
        </h1>

        {/* Dropdown */}
        <div className="mb-5">
          <label className="mb-1 block text-sm text-gray-400">
            Badge Configuration
          </label>
          <select
            className="w-full rounded-lg border border-gray-300 bg-charcoal p-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-300"
            value={selectedTemplate?.template_name || ''}
            onChange={handleTemplateChange}
          >
            {templates?.templates.map((template, index) => (
              <option key={index} value={template.template_name}>
                {template.template_name}
              </option>
            ))}
          </select>
        </div>

        {/* Pass fetched user data and handlers as props */}
        <PrintMultipleTable
          users={fetchedUsers}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          onRowClick={handleUserClick}
          onRemoveUser={handleRemoveUser}
        />
      </div>

      {/* Conditionally render BadgeContainer based on state */}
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
  );
};

export default PrintMultipleBadges;
