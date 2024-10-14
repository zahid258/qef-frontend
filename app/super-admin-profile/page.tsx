'use client';
import Banner from '@/components/banner';
import Header from '@/components/layout/header';
import ButtonLoader from '@/components/loaders/ButtonLoader';
import LogoutModal from '@/components/modal/logout-modal';
import { useGetUserByEmail } from '@/react-query/hooks/adminUser/useGetUserByEmail';
import { useUpdatePassword } from '@/react-query/hooks/auth/useResetPassword';
import { formatDate } from '@/utils/formateDate';
import { useSession } from 'next-auth/react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';

interface CustomUser {
  token: string;
  email: string;
}

const SuperAdminProfile = () => {
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const token = user?.token;
  const email = user?.email || '';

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

  const {
    data: userData,
    isLoading: isUserLoading,
    isError: userError,
    isSuccess: userSuccess
  } = useGetUserByEmail({
    token,
    email
  });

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

    if (userError) {
      toast.error('Failed to get user details');
    }

    if (isSuccess) {
      toast.success('Password changed successfully');
      setShowChangePassword(false);
    }

    if (userSuccess) {
      toast.success('Get user details successfully');
    }
  }, [isSuccess, isError, toast, userError, userSuccess]);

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
    toast.success('Logged out successfully');
    setIsLogoutModalOpen(false);
    window.location.href = '/';
  };

  return (
    <div className="relative min-h-screen bg-gray-100 p-4 md:p-8">
      <Banner />
      <div className="rounded-xl bg-white/50 p-4 backdrop-blur-md md:p-8">
        <Header pageTitle={'Profile'} />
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
                    value={
                      isUserLoading
                        ? 'Loading...'
                        : `${userData?.first_name || ''} ${
                            userData?.last_name || ''
                          }`
                    }
                    readOnly
                  />
                </div>
                <div className="items-center md:flex md:space-x-4">
                  <label className="w-32 text-gray-600">Email Address</label>
                  <input
                    type="text"
                    title="email"
                    className="w-full rounded-lg border border-gray-300 bg-gray-100 p-2 text-gray-700 md:flex-1"
                    value={
                      isUserLoading ? 'Loading...' : userData?.email || 'N/A'
                    }
                    readOnly
                  />
                </div>
                <div className="items-center md:flex md:space-x-4">
                  <label className="w-32 text-gray-600">Created On</label>
                  <input
                    type="text"
                    title="createdOn"
                    className="w-full rounded-lg border border-gray-300 bg-gray-100 p-2 text-gray-700 md:flex-1"
                    value={
                      isUserLoading
                        ? 'Loading...'
                        : formatDate(userData?.created_on || '')
                    }
                    readOnly
                  />
                </div>
                <div className="items-center md:flex md:space-x-4">
                  <label className="w-32 text-gray-600">Role</label>
                  <input
                    type="text"
                    title="role"
                    className="w-full rounded-lg border border-gray-300 bg-gray-100 p-2 text-gray-700 md:flex-1"
                    value={
                      isUserLoading ? 'Loading...' : userData?.role || 'N/A'
                    }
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
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-600">
                  Set a unique password to protect your account
                </p>
                <button
                  onClick={handleChangePasswordClick}
                  className="rounded-lg bg-maroon px-4 py-2 text-white transition duration-200 hover:bg-red-950"
                >
                  Change Password
                </button>
              </div>
            </div>

            {/* Logout Button */}
            <div className="mt-6 rounded-xl bg-white px-4 py-2 shadow-lg">
              <div className="flex items-center justify-between">
                <button
                  onClick={openLogoutModal}
                  className="flex w-1/4 items-center space-x-2 bg-white px-6 py-3 text-maroon transition duration-200 hover:bg-red-50"
                >
                  <span className="text-2xl">&#10162;</span>
                  <span>Logout</span>
                </button>
              </div>
            </div>
          </div>

          {/* Change Password Section */}
          {showChangePassword && (
            <div className="mt-4 flex-none rounded-xl bg-white p-4 shadow-lg md:mt-0 md:w-1/2">
              <h2 className="mb-4 text-lg font-semibold text-gray-800">
                Change Password
              </h2>
              <div className="space-y-6">
                <div>
                  <label className="text-sm font-medium text-gray-700">
                    Enter current password
                  </label>
                  <input
                    type="password"
                    className="mt-1 w-full rounded-lg border border-gray-300 bg-gray-100 p-2 text-gray-700"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                  />
                  <Link
                    href="/forgot-password"
                    className="text-sm text-red-500"
                  >
                    Forgot Password?
                  </Link>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700">
                    Enter new password
                  </label>
                  <input
                    type="password"
                    className="mt-1 w-full rounded-lg border border-gray-300 bg-gray-100 p-2 text-gray-700"
                    value={newPassword}
                    onChange={(e) => handlePasswordChange(e.target.value)}
                  />
                  <div className="mt-2 flex justify-between text-xs text-gray-500">
                    <div
                      className={`flex items-center ${
                        validation.hasUpperCase
                          ? 'text-green-600'
                          : 'text-red-500'
                      }`}
                    >
                      {validation.hasUpperCase ? '✔' : '✘'} Must contain at
                      least one upper case letter
                    </div>
                    <div
                      className={`flex items-center ${
                        validation.hasNumberOrSpecialChar
                          ? 'text-green-600'
                          : 'text-red-500'
                      }`}
                    >
                      {validation.hasNumberOrSpecialChar ? '✔' : '✘'} Must
                      contain at least one number or special character
                    </div>
                  </div>
                  <div className="mt-1 flex justify-between text-xs text-gray-500">
                    <div
                      className={`flex items-center ${
                        validation.hasLowerCase
                          ? 'text-green-600'
                          : 'text-red-500'
                      }`}
                    >
                      {validation.hasLowerCase ? '✔' : '✘'} Must contain at
                      least one lower case letter
                    </div>
                    <div
                      className={`flex items-center ${
                        validation.isValidLength
                          ? 'text-green-600'
                          : 'text-red-500'
                      }`}
                    >
                      {validation.isValidLength ? '✔' : '✘'} Must be at least 8
                      characters long
                    </div>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700">
                    Confirm new password
                  </label>
                  <input
                    type="password"
                    className="mt-1 w-full rounded-lg border border-gray-300 bg-gray-100 p-2 text-gray-700"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                </div>
              </div>

              {/* Save Password Button */}
              <div className="mt-6 text-right">
                <button
                  onClick={handleSavePassword}
                  className="rounded-lg bg-maroon px-4 py-2 text-white transition duration-200 hover:bg-red-950"
                  disabled={isPending}
                >
                  {isPending ? <ButtonLoader /> : 'Save Password'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      <LogoutModal
        isLogoutModalOpen={isLogoutModalOpen}
        closeLogoutModal={() => setIsLogoutModalOpen(false)}
        confirmLogout={handleLogout}
      />
    </div>
  );
};

export default SuperAdminProfile;
