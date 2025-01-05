'use client';
import { ChevronLeft } from 'lucide-react';
import { useState } from 'react';
import { useSession } from 'next-auth/react';
import EditUserForm from '@/components/forms/edit-user-form';
import BaseLayout from '@/components/layout/BaseLayout';
import SupervisorAddSubRoleCategories from '@/components/supervisor-add-sub-role-categories';
import SupervisorFullDetail from '@/components/supervisor-full-detail';
import SupervisorSubRoleCategories from '@/components/supervisor-sub-role-categories';
import SupervisorTable from '@/components/tables/supervisor-table';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import UserDetails from '@/components/user-details';
import { demoData } from '@/constants/demo';
import { SupervisorSubRoleText } from '@/constants/StaticText/supervisor';
import { supervisorTabs } from '@/constants/tabs';
import { useTournament } from '@/context/TournamentContext';
import { IUser } from '@/interface/role-categories/getRoleCategories';
import { CustomUser } from '@/auth.config';
import { useGetUserById } from '@/react-query/hooks/users/useGetUserById';

const SupervisorProfile = () => {
  const [activeModalTab, setActiveModalTab] = useState('All Tournaments');
  const [status, setStatus] = useState(false);
  const [activeUser, setActiveUser] = useState<any | null>(null);
  const [activeTournament, setActiveTournament] = useState<any | null>(null);
  const [viewTable, setViewTable] = useState(false);
  const [inviteUser, setInviteUser] = useState(false);
  const [registrationStatus, setRegistrationStatus] = useState();
  const [printBadgeModal] = useState();
  const [categoryDetails, setCategoryDetails] = useState<any>({});
  const [userPreview, setIsUserPreview] = useState(false);
  const [userDetail, setIsUserDetail] = useState<IUser>();
  const [editPreview, setIsEditPreview] = useState(false);
  const [editUserDetail, setIsEditUserDetail] = useState<IUser | null>(null);
  const { officialFullName, tournamentId } = useTournament();

  const { data: session } = useSession();
  const person = session?.user as CustomUser;
  const token = person?.token;

  // subRole Category
  const subRoleCategoryModal = (tournament: any) => {
    setActiveTournament(tournament);
    const filteredUsers = demoData.filter((user) => user.parent_id === 1);
    setActiveUser(filteredUsers);
    setStatus(true);
  };

  // Close the modal
  const handleModalClose = () => {
    setStatus(false);
    setInviteUser(false);
  };

  const { data } = useGetUserById({
    token,
    userId: String(userDetail?.userId),
    tournamentId: String(tournamentId)
  });

  const user = data?.user;

  // Add user logic
  const AddUser = (details: any) => {
    setCategoryDetails(details);
    setStatus(false);
    setViewTable(true);
    setInviteUser(true);
  };

  // view table
  const ViewUser = (details: any) => {
    setCategoryDetails(details);
    setViewTable(true);
  };

  //  preview user section
  const previewUser = (details: any) => {
    setIsUserDetail(details);
    setStatus(false);
    setIsUserPreview(true);
  };

  //  preview edit user section
  const previewEditUser = (editDetails: any) => {
    setIsEditUserDetail(editDetails);
    setStatus(false);
    setIsEditPreview(true);
    setIsUserPreview(false);
  };

  const isRightSideOpen =
    status || inviteUser || registrationStatus || userPreview || editPreview;
  return (
    <BaseLayout
      title={
        viewTable
          ? `${officialFullName} - People List`
          : 'QEF Accreditation Portal'
      }
    >
      <div className="grid w-full grid-cols-12 gap-6">
        <div
          className={`col-span-12 ${
            isRightSideOpen ? 'lg:col-span-8' : 'lg:col-span-12'
          } `}
        >
          {viewTable ? (
            <div className="flex flex-col">
              <div className="flex items-center justify-between">
                <button
                  className="mb-3 flex items-center justify-center gap-x-2 text-xl text-black"
                  onClick={() => {
                    setInviteUser(false);
                    setViewTable(false);
                  }}
                >
                  <ChevronLeft />
                  {SupervisorSubRoleText.ReturnTohome}
                </button>
                <Button
                  className="mb-3 flex items-center justify-center gap-x-2 rounded-lg bg-maroon text-base font-normal text-white"
                  onClick={() => {
                    setRegistrationStatus(undefined);
                    setInviteUser(true);
                  }}
                >
                  Invite People
                </Button>
              </div>
              <SupervisorTable
                setInviteUser={setInviteUser}
                activeTab="users"
                activeUser={activeUser}
                onStatusClick={subRoleCategoryModal}
                setRegistrationStatus={setRegistrationStatus}
                printBadgeModal={printBadgeModal}
                categoryDetails={categoryDetails}
                tournamentId={activeTournament?.tournament_id}
                previewUser={previewUser}
              />
            </div>
          ) : (
            <Tabs defaultValue={activeModalTab} className="w-full">
              <TabsList className="!h-auto !bg-transparent">
                {supervisorTabs.map((tab: string, index: number) => (
                  <TabsTrigger
                    key={index}
                    onClick={() => setActiveModalTab(tab)}
                    className={`rounded-xl !bg-transparent bg-none px-4 py-2 !text-black ${
                      activeModalTab === tab ? '!bg-white' : ''
                    }`}
                    value={tab}
                  >
                    {tab}
                  </TabsTrigger>
                ))}
              </TabsList>

              {/* Tab Contents */}
              {supervisorTabs.map((tab, index) => (
                <TabsContent key={index} value={tab}>
                  <SupervisorTable
                    activeTab={tab}
                    onStatusClick={subRoleCategoryModal}
                    categoryDetails={categoryDetails}
                    tournamentId={activeTournament?.tournament_id}
                  />
                </TabsContent>
              ))}
            </Tabs>
          )}
        </div>
        {isRightSideOpen && (
          <div className={`col-span-12 mt-10 lg:col-span-4 lg:mt-0 `}>
            {/* Conditional Modal Display */}
            {status && (
              <SupervisorSubRoleCategories
                activeTab={activeModalTab}
                onClose={handleModalClose}
                addUsers={AddUser}
                viewUsers={ViewUser}
                activeTournament={activeTournament}
              />
            )}
            {/* Add Users to Sub-Role Category */}
            {inviteUser && (
              <SupervisorAddSubRoleCategories
                onClose={handleModalClose}
                activeTournament={activeTournament}
                categoryDetails={categoryDetails}
              />
            )}
            {userPreview && user && (
              <UserDetails
                user={user}
                onClose={() => {
                  setIsUserPreview(false);
                  setInviteUser(true);
                }}
                onUpdate={() => {}}
                onEditUser={previewEditUser}
              />
            )}
            {editPreview && (
              <EditUserForm
                user={editUserDetail}
                onClose={() => {
                  setIsEditPreview(false);
                  setIsUserPreview(true);
                }}
                onUpdate={() => {}}
              />
            )}

            {registrationStatus && (
              <SupervisorFullDetail
                user={registrationStatus}
                onClose={() => setRegistrationStatus(undefined)}
              />
            )}
          </div>
        )}
      </div>
    </BaseLayout>
  );
};

export default SupervisorProfile;
