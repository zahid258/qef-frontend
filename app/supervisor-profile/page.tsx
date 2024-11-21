/* eslint-disable max-lines */
'use client';
import { CustomUser } from '@/auth.config';
import Banner from '@/components/banner';
import Header from '@/components/layout/header';
import ButtonLoader from '@/components/loaders/ButtonLoader';
import LogoutModal from '@/components/modal/logout-modal';
import { useUpdatePassword } from '@/react-query/hooks/auth/useResetPassword';
import { formatDate } from '@/utils/formateDate';
import { signOut, useSession } from 'next-auth/react';
import { useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';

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

  const handlePasswordChange = (password: string) => {
    setNewPassword(password);
    setValidation({
      hasUpperCase: /[A-Z]/.test(password),
      hasLowerCase: /[a-z]/.test(password),
      hasNumberOrSpecialChar: /[0-9!@#$%^&*]/.test(password),
      isValidLength: password.length >= 8
    });
  };

  useEffect(() => {
    if (isError) {
      toast.error('Failed to change password');
    }

    if (isSuccess) {
      toast.success('Password changed successfully');
      setShowChangePassword(false);
    }
  }, [isSuccess, isError]);

  const handleSavePassword = () => {
    if (
      newPassword === confirmPassword &&
      validation.hasUpperCase &&
      validation.hasLowerCase &&
      validation.hasNumberOrSpecialChar &&
      validation.isValidLength
    ) {
      updatePassword({ email, newPassword });
    } else {
      toast.error('Password does not meet all criteria or does not match');
    }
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
                          className={`text-xs ${
                            validation.hasUpperCase
                              ? 'text-green-600'
                              : 'text-gray-500'
                          }`}
                        >
                          • Contains at least one uppercase letter
                        </p>
                        <p
                          className={`text-xs ${
                            validation.hasLowerCase
                              ? 'text-green-600'
                              : 'text-gray-500'
                          }`}
                        >
                          • Contains at least one lowercase letter
                        </p>
                        <p
                          className={`text-xs ${
                            validation.hasNumberOrSpecialChar
                              ? 'text-green-600'
                              : 'text-gray-500'
                          }`}
                        >
                          • Contains at least one number or special character
                        </p>
                        <p
                          className={`text-xs ${
                            validation.isValidLength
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
