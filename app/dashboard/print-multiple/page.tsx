'use client';
import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useSession } from 'next-auth/react';
import PrintMultipleTable from '@/components/tables/print-multiple-table';
import { useTournament } from '@/context/TournamentContext';
import { BadgeTemplate } from '@/interface/badges/getBadgeTemplates';
import { IUserResponse } from '@/interface/users/mutliUsers';
import { useGetAllBadgeTemplates } from '@/react-query/hooks/badges/useGetBadgeTemplates';
import { useGetUsersByIds } from '@/react-query/hooks/users/useGetUsersByIds';
import { CustomUser } from '@/auth.config';
import PrintMultipleView from '@/components/pages/print-multiple/PrintMultipleView';

const PrintMultipleBadges = () => {
  const badgeRefs = useRef<(HTMLDivElement | null)[]>([]); // Array to hold refs for each badge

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

  // Fetch users by IDs
  const { data } = useGetUsersByIds({
    token,
    userIds,
    tournamentId: String(tournamentId)
  });

  const { data: templates } = useGetAllBadgeTemplates(tournamentId, token);

  // Function to scroll to the specific badge based on user ID
  const handleRowClick = (user: any) => {
    const targetRef = badgeRefs.current.find(
      (ref) => ref && ref.dataset.userId === user?.userId.toString()
    );

    if (targetRef) {
      targetRef.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleRemoveUser = (userId: string) => {
    setFetchedUsers((prevUsers) =>
      prevUsers.filter((user) => user.userId != userId)
    );
    setUserIds((prevIds) => prevIds.filter((id) => id != userId));
  };

  const handleTemplateChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedTemplateName = e.target.value;
    const selected = templates?.templates.find(
      (template) => template.template_name === selectedTemplateName
    );
    setSelectedTemplate(selected);
  };

  // Fetch user IDs from sessionStorage on component mount
  useEffect(() => {
    const storedUserIds = sessionStorage.getItem('selectedUserIds');

    if (storedUserIds) {
      setUserIds(JSON.parse(storedUserIds));
    }
  }, []);

  useEffect(() => {
    if (data?.users) {
      setFetchedUsers(data.users);
    }
  }, [data]);

  useEffect(() => {
    if (templates?.templates && templates.templates.length > 0) {
      setSelectedTemplate(templates.templates[0]);
    }
  }, [templates]);

  return (
    <div className="grid w-full w-full grid-cols-12 gap-x-4">
      <div className="col-span-12 lg:col-span-6">
        <h1 className="mb-4 text-xl font-normal text-gray-800 md:text-[2xl]">
          Print Multiple Individual Badges
        </h1>
        <div className="relative mb-2 w-full">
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
          users={fetchedUsers}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          onRowClick={handleRowClick}
          onRemoveUser={handleRemoveUser}
        />
      </div>

      <div className="col-span-12 lg:col-span-6">
        <PrintMultipleView
          users={fetchedUsers}
          selectedTemplate={selectedTemplate}
          subRefs={badgeRefs}
        />
      </div>
    </div>
  );
};

export default PrintMultipleBadges;
