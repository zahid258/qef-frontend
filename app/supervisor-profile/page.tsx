/* eslint-disable max-lines */
'use client';
import { CustomUser } from '@/auth.config';
import Banner from '@/components/banner';
import Header from '@/components/layout/header';
import SupervisorSubRoleCategories from '@/components/supervisor-sub-Role Categories';
import SupervisorTable from '@/components/tables/supervisor-table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { supervisorTabs } from '@/constants/tabs';
import { useState } from 'react';
import { ChevronDown, ChevronLeft, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import SupervisorAddSubRoleCategories from '@/components/supervisor-add-sub-Role Categories copy';
import toast from 'react-hot-toast';
import {
  SupervisorSubRoleText,
  DiscardSaved,
  toastNotification,
  PrintMutlipleText,
  PrintSizeHeading
} from '@/constants/StaticText/supervisor';
import SupervisorFullDetail from '@/components/supervisor-full-detail';
import PrintBadgeModal from '@/components/modal/print-badge-modal';
import { demoData } from '@/constants/demo';
import CtaToast from '@/components/toast/cta-toast';
import BadgePreviewPrintStatic from '@/components/badge-preview-print-static';
import SaveChangesModal from '@/components/modal/save-changes-modal';
import DiscardChangesModal from '@/components/modal/discard-changes-modal';

const SupervisorProfile = () => {
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const email = user?.email || '';
  const firstName = user?.first_name;
  const lastName = user?.last_name;

  const [validation, setValidation] = useState({
    hasUpperCase: false,
    hasLowerCase: false,
    hasNumberOrSpecialChar: false,
    isValidLength: false
  });

  const {
    mutate: updatePassword,
    isPending,
    isSuccess,
    isError
  } = useUpdatePassword();

  const handleChangePasswordClick = () => {
    setShowChangePassword(!showChangePassword);
  };

  // Add user logic
  const AddUser = () => {
    console.log('Add Users:', activeUser);
    // setActiveUser(null);
    setStatus(false);
    setViewTable(true);
    setInviteUser(true);
  };
  // view table
  const ViewUser = (users: any[]) => {
    console.log('View Users:', users);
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

  const openLogoutModal = () => {
    setIsLogoutModalOpen(true);
  };

  const handleLogout = () => {
    signOut({ callbackUrl: '/' });
    toast.success('Logging out...');
    setIsLogoutModalOpen(false);
  };

  return (
    <div className="relative min-h-screen bg-gray-100 p-4 md:p-8">
      <Banner />
      <div className="rounded-xl bg-white/50 p-4 backdrop-blur-md md:p-8">
        <Header pageTitle="Supervisor Profile" />
        <div className="mt-4 md:flex md:space-x-4">
          <div className="flex-none md:w-1/2">
            {/* General Information Section */}
            <div className="rounded-xl bg-white p-4 shadow-lg">
              <h2 className="mb-4 text-lg font-semibold text-gray-800">
                General Information
              </h2>
              <div className="space-y-4">
                <div className="items-center md:flex md:space-x-4">
                  <label className="w-32 text-gray-600">Full Name</label>
                  <input
                    type="text"
                    title="name"
                    className="w-full rounded-lg border border-gray-300 bg-gray-100 p-2 text-gray-700 md:flex-1"
                    value={`${firstName || 'Full'} ${lastName || 'Name'}`}
                    readOnly
                  />
                </div>
                <div className="items-center md:flex md:space-x-4">
                  <label className="w-32 text-gray-600">Email Address</label>
                  <input
                    type="text"
                    title="email"
                    className="w-full rounded-lg border border-gray-300 bg-gray-100 p-2 text-gray-700 md:flex-1"
                    value={email || 'someone@example.com'}
                    readOnly
                  />
                </div>
                <div className="items-center md:flex md:space-x-4">
                  <label className="w-32 text-gray-600">Created On</label>
                  <input
                    type="text"
                    title="createdOn"
                    className="w-full rounded-lg border border-gray-300 bg-gray-100 p-2 text-gray-700 md:flex-1"
                    value={formatDate(user?.created_at || 'Date')}
                    readOnly
                  />
                </div>
                <div className="items-center md:flex md:space-x-4">
                  <label className="w-32 text-gray-600">Role</label>
                  <input
                    type="text"
                    title="role"
                    className="w-full rounded-lg border border-gray-300 bg-gray-100 p-2 text-gray-700 md:flex-1"
                    value={user?.role || 'Supervisor'}
                    readOnly
                  />
                </div>
              </div>
            </div>

            {/* Change Password Section */}
            <div className="mt-6 rounded-xl bg-white p-4 shadow-lg">
              <h2 className="mb-3 text-lg font-semibold text-gray-800">
                Password
              </h2>
              <div className="space-y-4">
                <button
                  onClick={handleChangePasswordClick}
                  className="text-sm text-maroon hover:underline"
                >
                  Change Password
                </button>
                {showChangePassword && (
                  <div className="space-y-4">
                    <div>
                      <label className="mb-1 block text-sm text-gray-600">
                        New Password
                      </label>
                      <input
                        type="password"
                        value={newPassword}
                        onChange={(e) => handlePasswordChange(e.target.value)}
                        className="w-full rounded-lg border border-gray-300 p-2"
                      />
                      <div className="mt-2 space-y-1">
                        <p
                          className={`text-xs ${validation.hasUpperCase
                              ? 'text-green-600'
                              : 'text-gray-500'
                            }`}
                        >
                          • Contains at least one uppercase letter
                        </p>
                        <p
                          className={`text-xs ${validation.hasLowerCase
                              ? 'text-green-600'
                              : 'text-gray-500'
                            }`}
                        >
                          • Contains at least one lowercase letter
                        </p>
                        <p
                          className={`text-xs ${validation.hasNumberOrSpecialChar
                              ? 'text-green-600'
                              : 'text-gray-500'
                            }`}
                        >
                          • Contains at least one number or special character
                        </p>
                        <p
                          className={`text-xs ${validation.isValidLength
                              ? 'text-green-600'
                              : 'text-gray-500'
                            }`}
                        >
                          • At least 8 characters long
                        </p>
                      </div>
                    </div>
                    <div>
                      <label className="mb-1 block text-sm text-gray-600">
                        Confirm New Password
                      </label>
                      <input
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="w-full rounded-lg border border-gray-300 p-2"
                      />
                    </div>
                    <button
                      onClick={handleSavePassword}
                      disabled={isPending}
                      className="flex w-full items-center justify-center rounded-lg bg-maroon px-4 py-2 text-white transition-colors hover:bg-maroon/90 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {isPending ? <ButtonLoader /> : 'Save New Password'}
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Logout Section */}
            <div className="mt-6">
              <button
                onClick={openLogoutModal}
                className="text-sm text-maroon hover:underline"
              >
                Logout
              </button>
            </div>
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
              onEditClick={() => { }}
            />
          )}
          <PrintBadgeModal
            userId="1"
            onClose={() => setPrintBadgeModal(undefined)}
            onPrint={() => { }}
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

      {/* Logout Modal */}
      <LogoutModal
        isLogoutModalOpen={isLogoutModalOpen}
        closeLogoutModal={() => setIsLogoutModalOpen(false)}
        confirmLogout={handleLogout}
      />
    </div>
  );
};

export default SupervisorProfile;
