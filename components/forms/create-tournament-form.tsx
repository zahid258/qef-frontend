'use client';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Input } from '@/components/ui/input';
import { useState } from 'react';

const CreateTournamentForm = () => {
  const [startDate, setStartDate] = useState<Date | undefined>();
  const [endDate, setEndDate] = useState<Date | undefined>();

  return (
    <div className="max-w-2xl rounded-lg p-6">
      <h2 className="mb-6 text-xl font-semibold text-gray-800">
        Create New Tournament
      </h2>

      <div className="space-y-4">
        {/* Tournament Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Tournament Name<span className="text-red-500">*</span>
          </label>
          <Input
            placeholder="Equestrian - Paralympic Games Paris 2024"
            className="mt-1 w-full bg-white"
          />
        </div>

        {/* Tournament Short Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Tournament Short Name
          </label>
          <Input
            placeholder="Paris Paralympics 2024"
            className="mt-1 w-full bg-white"
          />
        </div>

        {/* Generated URL */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Generated URL
          </label>
          <Input
            value="http://badges.qaf.com.qa/paris-paralympics-2024"
            className="mt-1 w-full bg-white text-gray-400"
            disabled
          />
        </div>

        {/* Location */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Location
          </label>
          <Input placeholder="Paris, France" className="mt-1 w-full bg-white" />
        </div>

        {/* Start Date and End Date */}
        <div className="grid grid-cols-2 gap-4 rounded-lg bg-white p-5 text-black">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Start Date
            </label>
            <Calendar
              selected={startDate}
              onSelect={setStartDate}
              className="mt-1"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              End Date
            </label>
            <Calendar
              selected={endDate}
              onSelect={setEndDate}
              className="mt-1"
            />
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="mt-8 flex justify-end space-x-4">
        <Button variant="outline" className="bg-gray-200 text-gray-700">
          Discard
        </Button>
        <Button className="bg-red-600 text-white">Create</Button>
      </div>
    </div>
  );
};

export default CreateTournamentForm;
