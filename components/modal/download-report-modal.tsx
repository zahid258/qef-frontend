import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';

type DownloadReportModalProps = {
  isOpen: boolean;
  onClose: () => void;
  reportLabel: string;
  onDownload: () => void;
  setFormat: (format: 'pdf' | 'csv' | 'excel') => void;
  selectedType: number;
  setSelectedType: (type: number) => void;
  roleCategories: any;
  tournamentId: any;
};

const DownloadReportModal: React.FC<DownloadReportModalProps> = ({
  isOpen,
  onClose,
  reportLabel,
  onDownload,
  setFormat,
  selectedType,
  setSelectedType,
  roleCategories,
  tournamentId
}) => {
  const [selectedFormat, setSelectedFormat] = useState<'pdf' | 'csv' | 'excel'>(
    'pdf'
  );

  const handleFormatChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const format = event.target.value as 'pdf' | 'csv' | 'excel';
    setSelectedFormat(format);
    setFormat(format);
  };

  const handleDownloadClick = () => {
    onDownload();
    setSelectedFormat('pdf');
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-white text-black">
        <DialogHeader>
          <DialogTitle className="text-2xl font-medium text-black">
            Download Report
          </DialogTitle>
        </DialogHeader>
        <div className="mb-4 text-sm text-gray-700">
          <p>
            You are about to download the report for {reportLabel.toLowerCase()}
            . Please select the format you would like to download the report in.
          </p>
        </div>
        {(reportLabel === 'Access Zone' || reportLabel === 'Role Category') && (
          <div className="mb-4">
            <label className="text-gray-500">Select {reportLabel}</label>
            <select
              defaultValue={selectedType}
              onChange={(event) => {
                setSelectedType(+event.target.value);
              }}
              className="mt-2 w-full rounded-md border bg-white p-2"
            >
              {reportLabel === 'Access Zone' ? (
                <>
                  <option value={1}>General Access</option>
                  <option value={0}>Restricted Access</option>
                </>
              ) : (
                <>
                  {roleCategories?.data?.length > 0 &&
                    roleCategories.data.map((roleCategory: any) => {
                      return (
                        <>
                          <option value={roleCategory.role_category_id}>
                            {roleCategory?.eng_name}
                          </option>
                        </>
                      );
                    })}
                </>
              )}
            </select>
          </div>
        )}
        <div className="mb-4">
          <label className="text-gray-500">Download Format</label>
          <select
            value={selectedFormat}
            onChange={handleFormatChange}
            className="mt-2 w-full rounded-md border bg-white p-2"
          >
            <option value="pdf">PDF</option>
            <option value="excel">Excel</option>
            <option value="csv">CSV</option>
          </select>
        </div>
        <div className="flex flex-col space-y-4">
          <Button
            onClick={handleDownloadClick}
            className="w-full bg-maroon text-white hover:bg-darkmaroon"
          >
            Download
          </Button>
          <Button
            onClick={onClose}
            className="w-full bg-gray-200 text-gray-800 hover:bg-gray-300"
          >
            Cancel
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DownloadReportModal;
