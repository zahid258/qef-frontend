'use client';
import Image from 'next/image';
import React, { useState } from 'react';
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
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedReportLabel, setSelectedReportLabel] = useState<string | null>(
    null
  );

  const openModal = (label: string) => {
    setSelectedReportLabel(label);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setSelectedReportLabel(null);
    setIsModalOpen(false);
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
        />
      )}
    </div>
  );
};

export default TournamentReports;
