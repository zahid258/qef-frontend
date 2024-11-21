/* eslint-disable max-lines */
'use client';
import BadgePreviewPrintStatic from '@/components/badge-preview-print-static';
import Header from '@/components/layout/header';
import PrintBadgeModal from '@/components/modal/print-badge-modal';
import SaveCancelModal from '@/components/modal/save-cancel-modal';
import SupervisorAddSubRoleCategories from '@/components/supervisor-add-sub-Role Categories copy';
import SupervisorFullDetail from '@/components/supervisor-full-detail';
import SupervisorSubRoleCategories from '@/components/supervisor-sub-Role Categories';
import SupervisorTable from '@/components/tables/supervisor-table';
import CtaToast from '@/components/toast/cta-toast';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { demoData } from '@/constants/demo';
import {
  DiscardSaved,
  PrintMutlipleText,
  PrintSizeHeading,
  SupervisorSubRoleText,
  toastNotification
} from '@/constants/StaticText/supervisor';
import { supervisorTabs } from '@/constants/tabs';
import { ChevronDown, ChevronLeft } from 'lucide-react';
import React, { useState } from 'react';
import toast from 'react-hot-toast';

const Superviosr = () => {
  const [activeModalTab, setActiveModalTab] = useState('All Tournaments');
  const [status, setStatus] = useState(false);
  const [activeUser, setActiveUser] = useState<any | null>(null);
  const [viewTable, setViewTable] = useState(false);
  const [inviteUser, setInviteUser] = useState(false);
  const [saveCancelOpen, setSaveCancelOpen] = useState(false);
  const [newInviteUser, setNewInviteUser] = useState<any[]>([]);
  const [savedDiscard, setSavedDiscard] = useState(false);
  const [registrationStatus, setRegistrationStatus] = useState();
  const [printBadgeModal, setPrintBadgeModal] = useState();
  const [selctedAllPrintBadge, setSelctedAllPrintBadge] = useState();
  const [multiplePrintBadgeModal, setMultiplePrintBadgeModal] = useState();
  const [multiplePrint, setMultiplePrint] = useState(false);
  const sizes = ['A4', 'A5', 'A6', 'A7'];
  const [selectedSize, setSelectedSize] = useState<string>('A4');

  // subRole Category
  const subRoleCategoryModal = (users: any) => {
    const filteredUsers = demoData.filter(
      (user) => user.parent_id === users.tournamentId
    );
    setActiveUser(filteredUsers);
    console.log('Filtered Users:', filteredUsers);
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
    console.log(newInviteUser);
    console.log(activeUser);
    setActiveUser((prevActiveUser: any) => [
      ...prevActiveUser,
      ...newInviteUser
    ]);
    toast.success(toastNotification.listedSaved);
    setSaveCancelOpen(false);
    setInviteUser(false);
  };

  const unSelected = () => {
    setInviteUser(false);
    setSelctedAllPrintBadge(undefined);
  };

  const printBadge = () => {
    setViewTable(false);
    setMultiplePrint(true);
    setSelctedAllPrintBadge(undefined);
  };

  const closeToast = () => {
    setSelctedAllPrintBadge(undefined);
  };

  const handleSizeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedSize(e.target.value);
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
                  activeTab="view"
                  activeUser={activeUser}
                  onStatusClick={subRoleCategoryModal}
                  setInviteUser={setInviteUser}
                  registrationStatus={registrationStatus}
                  setRegistrationStatus={setRegistrationStatus}
                  setPrintBadgeModal={setPrintBadgeModal}
                  printBadgeModal={printBadgeModal}
                  selctedAllPrintBadge={selctedAllPrintBadge}
                  setSelctedAllPrintBadge={setSelctedAllPrintBadge}
                />
              </>
            ) : multiplePrint ? (
              <>
                <div className="mb-4 flex flex-col  items-start justify-between gap-y-2">
                  <span className="mb-3 flex items-center justify-center gap-x-2 text-xl text-black">
                    {PrintMutlipleText.PrintMultipleUserBadges}
                  </span>
                  <div className="relative w-full">
                    <select
                      className="w-full appearance-none rounded-lg border border-gray-300 bg-white p-3 pt-6 text-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-300"
                      value={selectedSize || ''}
                      onChange={handleSizeChange}
                    >
                      <option value="" disabled>
                        {PrintSizeHeading.SelectATemplate}
                      </option>
                      {sizes.map((size, index) => (
                        <option key={index} value={size}>
                          {size}
                        </option>
                      ))}
                    </select>
                    <label className="absolute left-3 top-2 text-sm text-gray-400">
                      {PrintSizeHeading.BadgeConfiguration}
                    </label>
                    <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
                  </div>
                </div>
                <SupervisorTable
                  activeTab="print"
                  activeUser={activeUser}
                  onStatusClick={subRoleCategoryModal}
                  setInviteUser={setInviteUser}
                  registrationStatus={registrationStatus}
                  setRegistrationStatus={setRegistrationStatus}
                  setPrintBadgeModal={setPrintBadgeModal}
                  printBadgeModal={printBadgeModal}
                  selctedAllPrintBadge={selctedAllPrintBadge}
                  setSelctedAllPrintBadge={setSelctedAllPrintBadge}
                  multiplePrintBadgeModal={multiplePrintBadgeModal}
                  setMultiplePrintBadgeModal={setMultiplePrintBadgeModal}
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
              activeUser={activeUser}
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
          <PrintBadgeModal
            userId="1"
            onClose={() => setPrintBadgeModal(undefined)}
            onPrint={() => {}}
            isModalOpen={printBadgeModal ? true : false}
          />
          {selctedAllPrintBadge && (
            <CtaToast
              unSelected={unSelected}
              printBadge={printBadge}
              closeToast={closeToast}
            />
          )}
          {multiplePrintBadgeModal && (
            <BadgePreviewPrintStatic
              isEditing={true}
              selectedSize={selectedSize}
              setMultiplePrintBadgeModal={setMultiplePrintBadgeModal}
              multiplePrintBadgeModal={multiplePrintBadgeModal}
              setMultiplePrint={setMultiplePrint}
              setViewTable={setViewTable}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default Superviosr;
