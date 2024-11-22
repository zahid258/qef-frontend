'use client';
import { useEffect, useState } from 'react';
import AccreditationStatus from '@/components/accreditation-status';
import Header from '@/components/layout/header';
import { CustomUser } from '@/auth.config';
import AccreditationTable from '@/components/tables/accreditation-table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { accreditationPortalTabs } from '@/constants/tabs';
import { useSession } from 'next-auth/react';
import { useTournament } from '@/context/TournamentContext';
import { useGetAllTournaments } from '@/react-query/hooks/tournament/useGetAllTournaments';
import { getUserDetailsByTournamentId } from '@/react-query/api/accreditation-portal/getUserDetailsByTournamentId';

const AccreditationPortal = () => {
  const [tournaments, setTournaments] = useState<any>([]);
  const [activeModalTab, setActiveModalTab] = useState('All Tournaments');
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [activeTournament, setActiveTournament] = useState<any>();
  const [activeId, setActiveId] = useState<any>();
  const [userDetails, setUserDetails] = useState<any>([]);
  const [shouldFetch, setShouldFetch] = useState(false);
  const [shouldFetchUser, setFetchUser] = useState(false);
  const { tournamentId } = useTournament();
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
  } = useGetAllTournaments(token, userId, role, activeModalTab, shouldFetch);
  const handleModalOpen = async (statuType: string, id: any) => {
    setActiveModal(statuType);
    setActiveId(id);
    setFetchUser(true);
    try {
      const res = await getUserDetailsByTournamentId(token, userId, id);
      if (res?.user?.userId) {
        setUserDetails({ ...res.user });
      } else {
        setUserDetails(null);
      }
    } catch (error) {
      console.log('error', error);
      setUserDetails(null);
    }
  };

  const handleModalClose = () => {
    setActiveModal(null);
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
      if (tournamentData?.tournaments?.length) {
        setTournaments([...tournamentData?.tournaments]);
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
    <div className="relative min-h-screen p-4 md:p-8">
      <div className="rounded-xl bg-white/50 p-5 backdrop-blur-md md:p-10">
        <Header pageTitle="QEF Accreditation Portal" />
        <div className="mt-4 w-full  gap-4   md:flex ">
          <div className="w-full ">
            <Tabs defaultValue={activeModalTab} className="w-full">
              <TabsList className="!h-auto !bg-transparent ">
                {accreditationPortalTabs.map((tab: string, index: number) => (
                  <TabsTrigger
                    key={index}
                    onClick={() => {
                      setTournaments([]);
                      setActiveModalTab(tab);
                      setActiveModal(null);
                      setActiveTournament(null);
                      setUserDetails(null);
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
                    activeTab={tab}
                    onStatusClick={handleModalOpen}
                    tournaments={tournaments}
                    setActiveTournament={setActiveTournament}
                  />
                </TabsContent>
              ))}
            </Tabs>
          </div>
          {activeModal && (
            <AccreditationStatus
              activeTab={activeModalTab}
              onClose={handleModalClose}
              activeStatus={activeModal}
              tournament={activeTournament}
              userDetails={userDetails}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default AccreditationPortal;
