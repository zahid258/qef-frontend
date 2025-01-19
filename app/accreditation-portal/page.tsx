'use client';
import { useSession } from 'next-auth/react';
import { useEffect, useState } from 'react';
import { CustomUser } from '@/auth.config';
import AccreditationStatus from '@/components/accreditation-status';
import BaseLayout from '@/components/layout/BaseLayout';
import AccreditationTable from '@/components/tables/accreditation-table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { accreditationPortalTabs } from '@/constants/tabs';
import { getUserDetailsByTournamentId } from '@/react-query/api/accreditation-portal/getUserDetailsByTournamentId';
import { useGetAllTournaments } from '@/react-query/hooks/tournament/useGetAllTournaments';

const AccreditationPortal = () => {
  const [tournaments, setTournaments] = useState<any>([]);
  const [activeModalTab, setActiveModalTab] = useState('All Tournaments');
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [userDetails, setUserDetails] = useState<any>([]);
  const [selectedTournamentId, setSelectedTournamentId] = useState<
    string | undefined
  >(undefined);
  const [shouldFetch, setShouldFetch] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const token = user?.token;
  const userId = user?.user_id;
  const role = user?.role;

  const {
    data: tournamentData,
    isLoading: isTournamentLoading,
    isError: isTournamentError,
    isSuccess: isTournamentSuccess
  } = useGetAllTournaments({
    token,
    userId,
    role,
    status: activeModalTab,
    page: currentPage,
    limit: pageSize,
    shouldFetch
  });

  useEffect(() => {
    setCurrentPage(1); 
    setShouldFetch(true); 
  }, [pageSize]);

  const handleModalOpen = async (statuType: string, id: any) => {
    setActiveModal(statuType);
    setSelectedTournamentId(id);

    try {
      const res = await getUserDetailsByTournamentId(token, userId, id);

      if (res?.user?.userId) {
        setUserDetails({ ...res.user });
      } else {
        setUserDetails(null);
      }
    } catch (error) {
      setUserDetails(null);
    }
  };

  const handleModalClose = () => {
    setActiveModal(null);
    setSelectedTournamentId(undefined);
  };

  useEffect(() => {
    if (activeModalTab && role) {
      setShouldFetch(true);
    }
  }, [activeModalTab, userId, role]);

  useEffect(() => {
    if (
      tournamentData &&
      !isTournamentError &&
      !isTournamentLoading &&
      isTournamentSuccess
    ) {
      if (
        tournamentData &&
        tournamentData.tournaments &&
        tournamentData.tournaments.length
      ) {
        setTournaments([...tournamentData.tournaments]);
      } else {
        setTournaments([]);
      }
      setShouldFetch(false);
    } else if (isTournamentError) {
      setShouldFetch(false);
      setTournaments([]);
    }
  }, [
    tournamentData,
    isTournamentLoading,
    isTournamentSuccess,
    isTournamentError
  ]);

  return (
    <BaseLayout title="QEF Accreditation Portal">
      <div
        className={`${
          activeModal
            ? 'grid grid-cols-2 gap-4 xl:grid-cols-[2fr_1fr] '
            : 'w-full'
        } `}
      >
        <Tabs defaultValue={activeModalTab}>
          <TabsList className="selectscroll flex !h-auto items-center  justify-start overflow-x-auto  !bg-transparent  pb-2 lg:pb-0 ">
            {accreditationPortalTabs.map((tab: string, index: number) => (
              <TabsTrigger
                key={index}
                onClick={() => {
                  setTournaments([]);
                  setActiveModalTab(tab);
                  setActiveModal(null);
                  setUserDetails(null);
                  setSelectedTournamentId(undefined);
                }}
                className={`rounded-xl !bg-transparent  bg-none px-4 py-2 !text-black ${
                  activeModalTab === tab ? '!bg-white' : ''
                }`}
                value={tab}
              >
                {tab}
              </TabsTrigger>
            ))}
          </TabsList>
          {accreditationPortalTabs.map((tab, index) => (
            <TabsContent key={index} value={tab}>
              <AccreditationTable
                activeModal={activeModal}
                onStatusClick={handleModalOpen}
                tournaments={tournaments}
                pageSize={pageSize}
                setPageSize={setPageSize}
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
                totaltournaments={tournamentData?.totalItems || 0}
              />
            </TabsContent>
          ))}
        </Tabs>

        {activeModal && (
          <AccreditationStatus
            activeTab={activeModalTab}
            onClose={handleModalClose}
            userDetails={userDetails}
            tournamentId={selectedTournamentId}
          />
        )}
      </div>
    </BaseLayout>
  );
};

export default AccreditationPortal;
