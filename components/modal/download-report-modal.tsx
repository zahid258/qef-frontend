import React from 'react';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';

type DownloadReportModalProps = {
  isOpen: boolean;
  onClose: () => void;
  reportLabel: string;
};

const DownloadReportModal: React.FC<DownloadReportModalProps> = ({
  isOpen,
  onClose,
  reportLabel
}) => {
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
            <select className="mt-2 w-full rounded-md border bg-white p-2">
              {reportLabel === 'Access Zone' ? (
                <>
                  <option>General Access</option>
                  <option>Restricted Access</option>
                </>
              ) : (
                <>
                  <option>IT Support</option>
                  <option>HR</option>
                  <option>Finance</option>
                </>
              )}
            </select>
          </div>
        )}
        <div className="mb-4">
          <label className="text-gray-500">Download Format</label>
          <select className="mt-2 w-full rounded-md border bg-white p-2">
            <option>PDF</option>
            <option>Excel</option>
            <option>CSV</option>
          </select>
        </div>
        <div className="flex flex-col space-y-4">
          <Button
            onClick={onClose}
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
