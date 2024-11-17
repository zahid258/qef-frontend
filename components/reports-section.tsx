'use client';
import { CustomUser } from '@/auth.config';
import { useGetPendingRequestsReport } from '@/react-query/hooks/reports/useGetPendingRequestsReport';
import { useGetRejectedUsersReport } from '@/react-query/hooks/reports/useGetRejectedUsersReport';
import { useGetUserRegistrationReport } from '@/react-query/hooks/reports/useUserRegistrationReport';
import { useSession } from 'next-auth/react';
import Image from 'next/image';
import React, { useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';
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
  const user = session?.user as CustomUser;
  const token = user?.token;

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedReportLabel, setSelectedReportLabel] = useState<string | null>(
    null
  );
  const [format, setFormat] = useState<'pdf' | 'csv' | 'excel'>('pdf');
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
    error: registrationError
  } = useGetUserRegistrationReport({
    token: token || '',
    format,
    shouldFetch: shouldFetch && selectedReportLabel === 'User Registration'
  });

  const {
    data: pendingData,
    isLoading: isLoadingPending,
    error: pendingError
  } = useGetPendingRequestsReport({
    token: token || '',
    format,
    shouldFetch: shouldFetch && selectedReportLabel === 'Pending Requests'
  });

  const {
    data: rejectedData,
    isLoading: isLoadingRejected,
    error: rejectedError
  } = useGetRejectedUsersReport({
    token: token || '',
    format,
    shouldFetch: shouldFetch && selectedReportLabel === 'Rejected Users'
  });

  useEffect(() => {
    if (isLoadingRegistration || isLoadingPending || isLoadingRejected) {
      toast.loading(
        'Your report is being generated. It will be downloaded onto your device in a few minutes.'
      );
    }
  }, [isLoadingRegistration, isLoadingPending, isLoadingRejected]);

  useEffect(() => {
    const reportData = {
      'User Registration': registrationData,
      'Pending Requests': pendingData,
      'Rejected Users': rejectedData
    }[selectedReportLabel!];

    const reportError = {
      'User Registration': registrationError,
      'Pending Requests': pendingError,
      'Rejected Users': rejectedError
    }[selectedReportLabel!];

    if (shouldFetch && selectedReportLabel) {
      if (reportData) {
        if (reportData?.body?.url) {
          window.open(reportData?.body?.url, '_blank');
          toast.success('Your report has been downloaded.');
        } else {
          toast.success('Failed to download report');
        }

        // const blob = new Blob([reportData.body], {
        //   type:
        //     format === 'pdf'
        //       ? 'application/pdf'
        //       : 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        // });
        // const url = window.URL.createObjectURL(blob);
        // const link = document.createElement('a');
        // link.href = url;
        // link.setAttribute(
        //   'download',
        //   `${selectedReportLabel.toLowerCase().replace(' ', '_')}_report.${
        //     format === 'excel' ? 'xlsx' : format
        //   }`
        // );
        // document.body.appendChild(link);
        // link.click();
        // link.remove();
        // toast.dismiss(); // Remove loading toast
        // toast.success('Your report has been downloaded.');
        closeModal();
      } else if (reportError) {
        toast.dismiss(); // Remove loading toast
        toast.error(`Failed to download ${selectedReportLabel} report`);
      }
    }
  }, [
    registrationData,
    pendingData,
    rejectedData,
    registrationError,
    pendingError,
    rejectedError,
    format,
    selectedReportLabel,
    shouldFetch
  ]);

  const handleDownload = () => {
    if (
      ['User Registration', 'Pending Requests', 'Rejected Users'].includes(
        selectedReportLabel!
      )
    ) {
      setShouldFetch(true);
    } else {
      toast.success(`${selectedReportLabel} report downloaded successfully`);
      closeModal();
    }
  };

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
        />
      )}
    </div>
  );
};

export default TournamentReports;
