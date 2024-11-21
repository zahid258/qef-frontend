'use client';
import React, { useState } from 'react';
import { Calendar } from '@/components/ui/calendar';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

interface DatePickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectDate: (startDate: Date, endDate: Date) => void;
}

const DatePickerModal: React.FC<DatePickerModalProps> = ({
  isOpen,
  onClose,
  onSelectDate
}) => {
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);

  const handleSelectDates = () => {
    if (startDate && endDate) {
      onSelectDate(startDate, endDate);
      onClose();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        <DialogTitle>Select Start and End Dates</DialogTitle>
        <div className="flex gap-4">
          <div>
            <p>Start Date</p>
            <Calendar
              selected={startDate ?? undefined}
              onSelect={setStartDate}
            />
          </div>
          <div>
            <p>End Date</p>
            <Calendar selected={endDate ?? undefined} onSelect={setEndDate} />
          </div>
        </div>
        <div className="mt-4 flex justify-end">
          <Button onClick={handleSelectDates} disabled={!startDate || !endDate}>
            Confirm Dates
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DatePickerModal;
