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
  { iconPath: '/reports/Icon.svg', label: 'Individual Registration' },
  { iconPath: '/reports/Icon (1).svg', label: 'Badge Printing' },
  { iconPath: '/reports/Icon (2).svg', label: 'Access Zone' },
  { iconPath: '/reports/Icon (3).svg', label: 'Role Category' },
  {
    iconPath: '/reports/Icon (4).svg',
    label: 'Role Category Individual Number'
  },
  { iconPath: '/reports/Icon (5).svg', label: 'Pending Requests' },
  { iconPath: '/reports/Icon (6).svg', label: 'Rejected People' }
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

  const { data: registrationData, error: registrationError } =
    useGetUserRegistrationReport({
      tournamentId,
      token: token || '',
      format,
      shouldFetch:
        shouldFetch && selectedReportLabel === 'Individual Registration' // Fixed the label here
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
      shouldFetch: shouldFetch && selectedReportLabel === 'Rejected People' // Fixed the label here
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

  const { data: roleCategory, error: roleCategoryError } =
    useGetRoleCategoryReport({
      token: token || '',
      format,
      tournamentId: tournamentId || 0,
      type: selectedType,
      shouldFetch: shouldFetch && selectedReportLabel === 'Role Category'
    });

  const { data: roleCategoryUserNumber, error: roleCategoryUserNumberError } =
    useGetRoleCategoryUserNumberReport({
      token: token || '',
      format,
      tournamentId: tournamentId || 0,
      shouldFetch:
        shouldFetch && selectedReportLabel === 'Role Category Individual Number' // Fixed the label here
    });

  useEffect(() => {
    const reportData = {
      'Individual Registration': registrationData,
      'Pending Requests': pendingData,
      'Rejected People': rejectedData,
      'Badge Printing': badgePrinting,
      'Access Zone': accessZone,
      'Role Category': roleCategory,
      'Role Category Individual Number': roleCategoryUserNumber
    }[selectedReportLabel!];

    const reportError = {
      'Individual Registration': registrationError,
      'Pending Requests': pendingError,
      'Rejected People': rejectedError,
      'Badge Printing': badgePrintingError,
      'Access Zone': accessZoneError,
      'Role Category': roleCategoryError,
      'Role Category Individual Number': roleCategoryUserNumberError
    }[selectedReportLabel!];

    if (shouldFetch && selectedReportLabel) {
      if (reportData && reportData?.statusCode == 200) {
        if (reportData?.body?.url) {
          window.open(reportData?.body?.url, '_blank');
          toast.success('Your report has been downloaded.');
        } else if (reportData?.body?.message) {
          toast.success(`${reportData?.body?.message}`);
        } else {
          toast.error('Failed to download report');
        }
        closeModal();
        setFormat('pdf');
      } else if (reportError || reportData?.statusCode == 500) {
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
    roleCategoryError,
    roleCategoryUserNumberError,
    format,
    selectedReportLabel,
    shouldFetch
  ]);

  const handleDownload = () => {
    if (
      [
        'Individual Registration',
        'Pending Requests',
        'Rejected People',
        'Badge Printing',
        'Access Zone',
        'Role Category',
        'Role Category Individual Number'
      ].includes(selectedReportLabel!)
    ) {
      setShouldFetch(true);
    } else {
      toast.success(`${selectedReportLabel} report downloaded successfully`);
      closeModal();
      setFormat('pdf');
    }
  };

  const { data: roleCategories } = useGetRoleCategories({
    token,
    tournamentId: String(tournamentId)
  });

  return (
    <div className="flex h-screen w-full flex-col p-6">
      <header className="mb-6">
        <h1 className="text-2xl font-normal text-black">Tournament Reports</h1>
      </header>
      <div className="grid h-[calc(100vh-5rem)] w-full grid-cols-1 gap-6 overflow-y-auto px-4 sm:grid-cols-2 lg:grid-cols-3">
        {reports.map((report, index) => (
          <div
            key={index}
            className="flex h-full min-h-[200px] w-full cursor-pointer flex-col items-center justify-center rounded-lg bg-white p-6 shadow-lg transition-transform hover:scale-[1.02]"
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
