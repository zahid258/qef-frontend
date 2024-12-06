/* eslint-disable max-lines */
'use client';
import { Link } from 'lucide-react';
import { signOut, useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';
import { CustomUser } from '@/auth.config'; // Custom imports after external libraries
import BaseLayout from '@/components/layout/BaseLayout';
import ButtonLoader from '@/components/loaders/ButtonLoader';
import LogoutModal from '@/components/modal/logout-modal';
import { useUpdatePassword } from '@/react-query/hooks/auth/useResetPassword';
import { formatDate } from '@/utils/formateDate';

const SupervisorProfile = () => {
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');

  const router = useRouter();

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
      signOut({ callbackUrl: '/' });
      toast.success('Logging out...');
    }
  }, [isSuccess, isError]);

  const handleSavePassword = () => {
    if (!currentPassword?.trim()) {
      toast.error('Please enter current password');
    } else if (
      newPassword === confirmPassword &&
      validation.hasUpperCase &&
      validation.hasLowerCase &&
      validation.hasNumberOrSpecialChar &&
      validation.isValidLength
    ) {
      updatePassword({ email, newPassword, currentPassword });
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

  const goBack = () => {
    router.back();
  };

  return (
    <>
      <BaseLayout title="Supervisor Profile">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="w-full">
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
                      firstName || lastName
                        ? `${firstName || ''} ${lastName || ''}`
                        : `Anonymous User`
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
                    value={user?.role || 'N/A'}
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
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm text-gray-600">
                  Set a unique password to protect your account
                </p>
                <button
                  onClick={handleChangePasswordClick}
                  className="rounded-lg bg-maroon px-2 py-2 text-sm text-white transition duration-200 hover:bg-darkmaroon md:px-4 md:text-lg"
                >
                  Change Password
                </button>
              </div>
            </div>

            {/* Logout Button */}
            <div className="mt-6 rounded-xl bg-white px-4 py-2 shadow-lg">
              <div className="flex items-center justify-between">
                <button
                  onClick={goBack}
                  className="bg-white px-6 py-3 text-maroon transition duration-200 hover:bg-red-50"
                >
                  <span>Back</span>
                </button>
                <button
                  onClick={openLogoutModal}
                  className="flex  items-center space-x-2 bg-white px-6 py-3 text-maroon transition duration-200 hover:bg-red-50"
                >
                  <span className="text-2xl">&#10162;</span>
                  <span>Logout</span>
                </button>
              </div>
            </div>
          </div>

          {/* Change Password Section */}
          {showChangePassword && (
            <div className="w-full rounded-xl bg-white p-4  shadow-lg">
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
                  <div className="mt-2 flex flex-wrap justify-between gap-1 text-xs text-gray-500">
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
                  <div className="mt-1 flex  flex-wrap justify-between gap-1 text-xs text-gray-500">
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
                  className="rounded-lg bg-maroon px-4 py-2 text-white transition duration-200 hover:bg-darkmaroon"
                  disabled={isPending}
                >
                  {isPending ? <ButtonLoader /> : 'Save Password'}
                </button>
              </div>
            </div>
          )}
        </div>
      </BaseLayout>

      {/* Logout Modal */}
      <LogoutModal
        isLogoutModalOpen={isLogoutModalOpen}
        closeLogoutModal={() => setIsLogoutModalOpen(false)}
        confirmLogout={handleLogout}
      />
    </>
  );
};

export default SupervisorProfile;
