'use client';
import { useState } from 'react';
import Header from '@/components/layout/header';
import DiscardChangesModal from '@/components/modal/discard-changes-modal';
import PrintBadgeModal from '@/components/modal/print-badge-modal';
import SaveChangesModal from '@/components/modal/save-changes-modal';
import SupervisorAddSubRoleCategories from '@/components/supervisor-add-sub-role-categories';
import SupervisorFullDetail from '@/components/supervisor-full-detail';
import SupervisorSubRoleCategories from '@/components/supervisor-sub-role-categories';
import SupervisorTable from '@/components/tables/supervisor-table';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { demoData } from '@/constants/demo';
import {
  SupervisorSubRoleText,
  toastNotification
} from '@/constants/StaticText/supervisor';
import { supervisorTabs } from '@/constants/tabs';
import { ChevronLeft } from 'lucide-react';
import toast from 'react-hot-toast';

const SupervisorProfile = () => {
  const [activeModalTab, setActiveModalTab] = useState('All Tournaments');
  const [status, setStatus] = useState(false);
  const [activeUser, setActiveUser] = useState<any | null>(null);
  const [activeTournament, setActiveTournament] = useState<any | null>(null);
  const [viewTable, setViewTable] = useState(false);
  const [inviteUser, setInviteUser] = useState(false);
  const [saveCancelOpen, setSaveCancelOpen] = useState(false);
  const [newInviteUser, setNewInviteUser] = useState<any[]>([]);
  const [savedDiscard, setSavedDiscard] = useState(false);
  const [registrationStatus, setRegistrationStatus] = useState();
  const [printBadgeModal, setPrintBadgeModal] = useState();
  const [categoryDetails, setCategoryDetails] = useState<any>({});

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

  const AddNewUser = (userData: any) => {
    setSaveCancelOpen(true);
    setSavedDiscard(true);
    setNewInviteUser(userData);
  };

  // cancel user to store in array
  const cancelUser = (userData: any) => {
    setSaveCancelOpen(true);
    setSavedDiscard(false);
    setNewInviteUser(userData);
  };

  //  close modal save and cancel
  const closeSaveCancelModal = () => {
    setSaveCancelOpen(false);
  };

  // const handleDiscard = () => {
  //   setNewInviteUser([]);
  //   setSaveCancelOpen(false);
  //   setInviteUser(false);
  // };

  const handleSaved = () => {
    setActiveUser((prevActiveUser: any) => [
      ...prevActiveUser,
      ...newInviteUser
    ]);
    toast.success(toastNotification.listedSaved);
    setSaveCancelOpen(false);
    setInviteUser(false);
  };

  return (
    <div className="relative min-h-screen   p-4 md:p-8">
      <div className="relative rounded-xl bg-white/50 p-5 backdrop-blur-md md:p-10">
        <Header
          pageTitle={
            viewTable ? 'NovaLabs - Users List' : 'QEF Accreditation Portal'
          }
        />
        <div className="mt-4  min-h-screen w-full items-start justify-between gap-4 md:flex  ">
          {/* Tabs Section */}
          <div className="w-full">
            {viewTable ? (
              <>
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
                    {' '}
                    Invite Users
                  </Button>
                </div>
                <SupervisorTable
                  activeTab="users"
                  activeUser={activeUser}
                  onStatusClick={subRoleCategoryModal}
                  setRegistrationStatus={setRegistrationStatus}
                  printBadgeModal={printBadgeModal}
                  categoryDetails={categoryDetails}
                  tournamentId={activeTournament?.tournament_id}
                />
              </>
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
              activeUser={activeUser}
              onClose={handleModalClose}
              addUsers={AddNewUser}
              cancelUsers={cancelUser}
              categoryDetails={categoryDetails}
            />
          )}
          {saveCancelOpen && savedDiscard ? (
            <SaveChangesModal
              supervisor={true}
              entityName="User List ?"
              isModalOpen={saveCancelOpen}
              closeModal={closeSaveCancelModal}
              handleSave={handleSaved}
            />
          ) : (
            <DiscardChangesModal
              supervisor={true}
              entityName="User List ?"
              isModalOpen={saveCancelOpen}
              closeModal={closeSaveCancelModal}
            />
          )}
          {registrationStatus && (
            <SupervisorFullDetail
              user={registrationStatus}
              onClose={() => setRegistrationStatus(undefined)}
              onEditClick={() => {}}
            />
          )}
          {/* <PrintBadgeModal
            userId="1"
            onClose={() => setPrintBadgeModal(undefined)}
            onPrint={() => {}}
            isModalOpen={printBadgeModal ? true : false}
          /> */}
        </div>
      </div>
    </div>
  );
};

export default SupervisorProfile;
