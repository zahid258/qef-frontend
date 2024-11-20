'use client';
import Header from '@/components/layout/header';
import SupervisorSubRoleCategories from '@/components/supervisor-sub-Role Categories';
import SupervisorTable from '@/components/tables/supervisor-table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { supervisorTabs } from '@/constants/tabs';
import { useState } from 'react';
import { ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import SupervisorAddSubRoleCategories from '@/components/supervisor-add-sub-Role Categories copy';
import SaveCancelModal from '@/components/modal/save-cancel-modal';
import toast from 'react-hot-toast';
import {
  SupervisorSubRoleText,
  DiscardSaved,
  toastNotification
} from '@/constants/StaticText/supervisor';
import SupervisorFullDetail from '@/components/supervisor-full-detail';
import PrintBadgeModal from '@/components/modal/print-badge-modal';

const Supervisor = () => {
  const [activeModalTab, setActiveModalTab] = useState('All Tournaments');
  const [status, setStatus] = useState(false);
  const [activeUser, setActiveUser] = useState<any | null>(null);
  const [viewTable, setViewTable] = useState(false);
  const [inviteUser, setInviteUser] = useState(false);
  const [saveCancelOpen, setSaveCancelOpen] = useState(false);
  const [newInviteUser, setNewInviteUser] = useState<any[]>([]);
  const [savedDiscard, setSavedDiscard] = useState(false);
  const [registrationStatus, setRegistrationStatus] = useState();

  const handleModalOpen = (users: any) => {
    setActiveUser(users);
    setStatus(true);
  };

  // Close the modal
  const handleModalClose = () => {
    setStatus(false);
    setInviteUser(false);
  };

  // Add user logic
  const AddUser = () => {
    console.log('Add Users:', activeUser);
    // setActiveUser(null);
  };
  // view table
  const ViewUser = (users: any[]) => {
    console.log('View Users:', users);
    // setActiveUser(users);
    setStatus(false);
    setViewTable(true);
  };

  const AddNewUser = (userData: any) => {
    setSaveCancelOpen(true);
    setSavedDiscard(true);
    setNewInviteUser(userData);
    console.log(userData);
  };
  // cancel user to store in array
  const cancelUser = (userData: any) => {
    setSaveCancelOpen(true);
    setSavedDiscard(false);
    setNewInviteUser(userData);
    console.log(userData);
  };
  //  close modal save and cancel
  const closeSaveCancelModal = () => {
    setSaveCancelOpen(false);
  };

  const handleDiscard = () => {
    setNewInviteUser([]);
    setSaveCancelOpen(false);
    setInviteUser(false);
  };
  const handleSaved = () => {
    setActiveUser((prevActiveUser: any) => ({
      ...prevActiveUser,
      users: [...prevActiveUser.users, ...newInviteUser]
    }));
    toast.success(toastNotification.listedSaved);
    setSaveCancelOpen(false);
    setInviteUser(false);
  };

  if (registrationStatus) {
    console.log(registrationStatus);
  }

  return (
    <div className="relative min-h-screen border p-4 md:p-8">
      <div className="rounded-xl bg-white/50 p-5 backdrop-blur-md md:p-10">
        <Header
          pageTitle={
            viewTable ? 'NovaLabs - Users List' : 'QEF Accreditation Portal'
          }
        />
        <div className="mt-4 w-full gap-4 md:flex">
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
                      setInviteUser(true);
                    }}
                  >
                    {' '}
                    Invite Users
                  </Button>
                </div>
                <SupervisorTable
                  activeTab={'view'}
                  activeUser={activeUser}
                  onStatusClick={handleModalOpen}
                  setRegistrationStatus={setRegistrationStatus}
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
                      onStatusClick={handleModalOpen}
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
              activeUser={activeUser}
            />
          )}
          {/* Add Users to Sub-Role Category */}
          {inviteUser && (
            <SupervisorAddSubRoleCategories
              onClose={handleModalClose}
              addUsers={AddNewUser}
              cancelUsers={cancelUser}
            />
          )}
          {saveCancelOpen && (
            <SaveCancelModal
              isModalOpen={saveCancelOpen}
              closeModal={closeSaveCancelModal}
              title={savedDiscard ? DiscardSaved.Save : DiscardSaved.Discard}
              description={
                savedDiscard
                  ? DiscardSaved.SaveDescription
                  : DiscardSaved.DiscardDescription
              }
              actions={[
                {
                  label: savedDiscard
                    ? DiscardSaved.SavedChanges
                    : DiscardSaved.DiscardChanges,
                  onClick: savedDiscard ? handleSaved : handleDiscard,
                  className: 'bg-maroon text-white '
                },
                {
                  label: DiscardSaved.Cancel,
                  onClick: closeSaveCancelModal,
                  className: 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                }
              ]}
            />
          )}
          {registrationStatus && (
            <SupervisorFullDetail
              user={registrationStatus}
              onClose={() => setRegistrationStatus(undefined)}
              onEditClick={() => {}}
            />
          )}
          {/* <div className='max-h-[300px] h-full border overflow-hidden'>

                        <PrintBadgeModal userId='12' onClose={() => { }} onPrint={() => { }} isModalOpen={true} />
                    </div> */}
        </div>
      </div>
    </div>
  );
};

export default Supervisor;
