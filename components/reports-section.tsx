'use client';
import { useSession } from 'next-auth/react';
import Image from 'next/image';
import React, { useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';
import { useGetUserRegistrationReport } from '@/react-query/hooks/reports/useUserRegistrationReport';
import { useGetRejectedUsersReport } from '@/react-query/hooks/reports/useGetRejectedUsersReport';
import { useGetPendingRequestsReport } from '@/react-query/hooks/reports/useGetPendingRequestsReport';
import { CustomUser } from '@/auth.config';
import { useGetBadgePrintingReport } from '@/react-query/hooks/reports/useGetBadgePrintingReport';
import { useTournament } from '@/context/TournamentContext';
import { useGetAccessZoneReport } from '@/react-query/hooks/reports/useGetAccessZoneReport';
import { useGetRoleCategoryReport } from '@/react-query/hooks/reports/useRoleCategoryReport';
import { useGetRoleCategories } from '@/react-query/hooks/roleCategories/useAllRoleCategories';
import { useGetRoleCategoryUserNumberReport } from '@/react-query/hooks/reports/useGetRoleCategoryUserNumberReport';
import DownloadReportModal from '../components/modal/download-report-modal';

type Report = {
  iconPath: string;
  label: string;
};

const reports: Report[] = [
  { iconPath: '/reports/Icon.svg', label: 'User Registration' },
  { iconPath: '/reports/Icon (1).svg', label: 'Badge Printing' },
  { iconPath: '/reports/Icon (2).svg', label: 'Access Zone' },
  { iconPath: '/reports/Icon (3).svg', label: 'Role Category' },
  { iconPath: '/reports/Icon (4).svg', label: 'Role Category User Number' },
  { iconPath: '/reports/Icon (5).svg', label: 'Pending Requests' },
  { iconPath: '/reports/Icon (6).svg', label: 'Rejected Users' }
];

const TournamentReports: React.FC = () => {
  const { data: session } = useSession();
  const { tournamentId } = useTournament();
  const user = session?.user as CustomUser;
  const token = user?.token;

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedReportLabel, setSelectedReportLabel] = useState<string | null>(
    null
  );
  const [format, setFormat] = useState<'pdf' | 'csv' | 'excel'>('pdf');
  const [selectedType, setSelectedType] = useState<number>(1);
  const [shouldFetch, setShouldFetch] = useState(false);

  const openModal = (label: string) => {
    setSelectedReportLabel(label);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setSelectedReportLabel(null);
    setIsModalOpen(false);
    setShouldFetch(false);
  };

  const {
    data: registrationData,
    isLoading: isLoadingRegistration,
    isSuccess: isRegistrationSuccess,
    error: registrationError
  } = useGetUserRegistrationReport({
    tournamentId,
    token: token || '',
    format,
    shouldFetch: shouldFetch && selectedReportLabel === 'User Registration'
  });

  const {
    data: pendingData,
    isLoading: isLoadingPending,
    isSuccess: isPendingSuccess,
    error: pendingError
  } = useGetPendingRequestsReport({
    token: token || '',
    tournamentId,
    format,
    shouldFetch: shouldFetch && selectedReportLabel === 'Pending Requests'
  });

  const {
    data: rejectedData,
    isLoading: isLoadingRejected,
    isSuccess: isRejectedSuccess,
    error: rejectedError
  } = useGetRejectedUsersReport({
    token: token || '',
    tournamentId,
    format,
    shouldFetch: shouldFetch && selectedReportLabel === 'Rejected Users'
  });
  const {
    data: badgePrinting,
    isLoading: isLoadingBadgePrinting,
    isSuccess: isBadgePrintingSuccess,
    error: badgePrintingError
  } = useGetBadgePrintingReport({
    token: token || '',
    format,
    tournamentId: tournamentId || 0,
    shouldFetch: shouldFetch && selectedReportLabel === 'Badge Printing'
  });

  const {
    data: accessZone,
    isLoading: isLoadingAccessZone,
    isSuccess: isAccessZoneSuccess,
    error: accessZoneError
  } = useGetAccessZoneReport({
  const { data: registrationData, error: registrationError } =
    useGetUserRegistrationReport({
      tournamentId,
      token: token || '',
      format,
      shouldFetch: shouldFetch && selectedReportLabel === 'User Registration'
    });

  const { data: pendingData, error: pendingError } =
    useGetPendingRequestsReport({
      token: token || '',
      tournamentId,
      format,
      shouldFetch: shouldFetch && selectedReportLabel === 'Pending Requests'
    });

  const { data: rejectedData, error: rejectedError } =
    useGetRejectedUsersReport({
      token: token || '',
      tournamentId,
      format,
      shouldFetch: shouldFetch && selectedReportLabel === 'Rejected Users'
    });
  const { data: badgePrinting, error: badgePrintingError } =
    useGetBadgePrintingReport({
      token: token || '',
      format,
      tournamentId: tournamentId || 0,
      shouldFetch: shouldFetch && selectedReportLabel === 'Badge Printing'
    });

  const { data: accessZone, error: accessZoneError } = useGetAccessZoneReport({
    token: token || '',
    format,
    tournamentId: tournamentId || 0,
    type: selectedType,
    shouldFetch: shouldFetch && selectedReportLabel === 'Access Zone'
  });

  const {
    data: roleCategory,
    isSuccess: isRoleCategorySuccess,
    error: roleCategoryError
  } = useGetRoleCategoryReport({
    token: token || '',
    format,
    tournamentId: tournamentId || 0,
    type: selectedType,
    shouldFetch: shouldFetch && selectedReportLabel === 'Role Category'
  });

  const {
    data: roleCategoryUserNumber,
    isLoading: isLoadingRoleCategoryUserNumber,
    isSuccess: isRoleCategoryUserNumberSuccess,
    error: roleCategoryUserNumberError
  } = useGetRoleCategoryUserNumberReport({
    token: token || '',
    format,
    tournamentId: tournamentId || 0,
    shouldFetch:
      shouldFetch && selectedReportLabel === 'Role Category User Number'
  });

  // useEffect(() => {
  //   if (isLoadingRegistration || isLoadingPending || isLoadingRejected) {
  //     toast.loading(
  //       'Your report is being generated. It will be downloaded onto your device in a few minutes.'
  //     );
  //   }
  // }, [isLoadingRegistration, isLoadingPending, isLoadingRejected]);

  useEffect(() => {
    const reportData = {
      'User Registration': registrationData,
      'Pending Requests': pendingData,
      'Rejected Users': rejectedData,
      'Badge Printing': badgePrinting,
      'Access Zone': accessZone,
      'Role Category': roleCategory,
      'Role Category User Number': roleCategoryUserNumber
    }[selectedReportLabel!];

    const reportError = {
      'User Registration': registrationError,
      'Pending Requests': pendingError,
      'Rejected Users': rejectedError,
      'Badge Printing': badgePrintingError,
      'Access Zone': accessZoneError,
      'Role Category': roleCategoryError,
      'Role Category User Number': roleCategoryUserNumber
    }[selectedReportLabel!];

    if (shouldFetch && selectedReportLabel) {
      if (reportData && reportData?.statusCode == 200) {
        if (reportData?.body?.url) {
          // window.open(reportData?.body?.url, '_blank');
          toast.success('Your report has been downloaded.');
        } else {
          toast.error('Failed to download report');
        }
        // toast.dismiss(); // Remove loading toast
        closeModal();
        setFormat('pdf');
      } else if (reportError || reportData?.statusCode == 500) {
        // toast.dismiss(); // Remove loading toast
        toast.error(`Failed to download ${selectedReportLabel} report`);
        closeModal();
        setFormat('pdf');
      }
    }
  }, [
    registrationData,
    pendingData,
    rejectedData,
    badgePrinting,
    accessZone,
    roleCategory,
    roleCategoryUserNumber,
    registrationError,
    pendingError,
    rejectedError,
    badgePrintingError,
    accessZoneError,
    format,
    selectedReportLabel,
    shouldFetch
  ]);

  useEffect(() => {
    if (
      shouldFetch &&
      selectedReportLabel == 'User Registration' &&
      registrationData?.body?.url &&
      registrationData?.statusCode == 200 &&
      isRegistrationSuccess &&
      !registrationError &&
      !isLoadingRegistration
    ) {
      window.open(registrationData?.body?.url, '_blank');
    }
  }, [isRegistrationSuccess, shouldFetch]);
  useEffect(() => {
    if (
      shouldFetch &&
      selectedReportLabel == 'Badge Printing' &&
      badgePrinting?.body?.url &&
      badgePrinting?.statusCode == 200 &&
      isBadgePrintingSuccess &&
      !badgePrintingError &&
      !isLoadingBadgePrinting
    ) {
      window.open(badgePrinting?.body?.url, '_blank');
    }
  }, [isBadgePrintingSuccess, shouldFetch]);
  useEffect(() => {
    if (
      shouldFetch &&
      selectedReportLabel == 'Access Zone' &&
      accessZone?.body?.url &&
      accessZone?.statusCode == 200 &&
      isAccessZoneSuccess &&
      !accessZoneError &&
      !isLoadingAccessZone
    ) {
      window.open(accessZone?.body?.url, '_blank');
    }
  }, [isAccessZoneSuccess, shouldFetch]);

  useEffect(() => {
    if (
      shouldFetch &&
      selectedReportLabel == 'Role Category' &&
      roleCategory?.body?.url &&
      roleCategory?.statusCode == 200 &&
      isRoleCategorySuccess &&
      !roleCategoryError &&
      !isLoadingRoleCategory
    ) {
      window.open(roleCategory?.body?.url, '_blank');
    }
  }, [isRoleCategorySuccess, shouldFetch]);

  useEffect(() => {
    if (
      shouldFetch &&
      selectedReportLabel == 'Role Category User Number' &&
      roleCategoryUserNumber?.body?.url &&
      roleCategoryUserNumber?.statusCode == 200 &&
      isRoleCategoryUserNumberSuccess &&
      !roleCategoryUserNumberError &&
      !isLoadingRoleCategoryUserNumber
    ) {
      window.open(roleCategoryUserNumber?.body?.url, '_blank');
    }
  }, [isRoleCategoryUserNumberSuccess, shouldFetch]);

  useEffect(() => {
    if (
      shouldFetch &&
      selectedReportLabel == 'Pending Requests' &&
      pendingData?.body?.url &&
      pendingData?.statusCode == 200 &&
      isPendingSuccess &&
      !pendingError &&
      !isLoadingPending
    ) {
      window.open(pendingData?.body?.url, '_blank');
    }
  }, [isPendingSuccess, shouldFetch]);

  useEffect(() => {
    if (
      shouldFetch &&
      selectedReportLabel == 'Rejected Users' &&
      rejectedData?.body?.url &&
      rejectedData?.statusCode == 200 &&
      isRejectedSuccess &&
      !rejectedError &&
      !isLoadingRejected
    ) {
      window.open(rejectedData?.body?.url, '_blank');
    }
  }, [isRejectedSuccess, shouldFetch]);

  const handleDownload = () => {
    if (
      [
        'User Registration',
        'Pending Requests',
        'Rejected Users',
        'Badge Printing',
        'Access Zone',
        'Role Category',
        'Role Category User Number'
      ].includes(selectedReportLabel!)
    ) {
      setShouldFetch(true);
    } else {
      toast.success(`${selectedReportLabel} report downloaded successfully`);
      closeModal();
      setFormat('pdf');
    }
  };

  const { data: roleCategories, isLoading: roleCategoriesLoading } =
    useGetRoleCategories({
      token,
      tournamentId: String(tournamentId)
    });

  return (
    <div className="flex h-screen max-h-screen w-full flex-col items-center p-6">
      <header className="mb-6 w-full max-w-5xl">
        <h1 className="text-2xl font-normal text-black">Tournament Reports</h1>
      </header>
      <div className="grid w-full max-w-5xl grid-cols-1 gap-12 sm:grid-cols-2 md:grid-cols-3">
        {reports.map((report, index) => (
          <div
            key={index}
            className="flex h-[200px] w-[320px] cursor-pointer flex-col items-center justify-center rounded-lg bg-white shadow-lg"
            onClick={() => openModal(report.label)}
          >
            <div className="h-18 w-18 mb-4 flex items-center justify-center rounded-full">
              <Image
                src={report.iconPath}
                alt={report.label}
                width={40}
                height={40}
              />
            </div>
            <span className="text-center text-lg font-medium text-gray-700">
              {report.label}
            </span>
          </div>
        ))}
      </div>

      {selectedReportLabel && (
        <DownloadReportModal
          isOpen={isModalOpen}
          onClose={closeModal}
          reportLabel={selectedReportLabel}
          onDownload={handleDownload}
          setFormat={setFormat}
          selectedType={selectedType}
          setSelectedType={setSelectedType}
          roleCategories={roleCategories}
          tournamentId={tournamentId}
        />
      )}
    </div>
  );
};
export default TournamentReports;
