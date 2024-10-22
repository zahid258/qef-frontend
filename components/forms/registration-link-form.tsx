'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useEffect, useState } from 'react';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';

interface Field {
  label: string;
  type: 'text' | 'email' | 'phone' | 'select';
  placeholder?: string;
  helperText?: string;
  options?: string[];
}

const staticFields: { [key: string]: Field } = {
  firstName: {
    label: 'First Name',
    type: 'text',
    placeholder: 'First Name',
    helperText: 'As per QID/Passport'
  },
  lastName: {
    label: 'Last Name',
    type: 'text',
    placeholder: 'Last Name',
    helperText: 'As per QID/Passport'
  },
  email: {
    label: 'Email Address',
    type: 'email',
    placeholder: 'Email Address'
  },
  phoneNumber: {
    label: 'Phone Number',
    type: 'phone',
    placeholder: 'Phone Number'
  },
  designation: {
    label: 'Designation',
    type: 'text',
    placeholder: 'Designation'
  },
  subRoleCategory: {
    label: 'Sub-Role Category',
    type: 'select',
    options: ['Category 1', 'Category 2']
  },
  qidPassportNo: {
    label: 'QID/Passport No.',
    type: 'text',
    placeholder: 'QID/Passport No.'
  },
  affiliation: {
    label: 'Affiliation',
    type: 'text',
    placeholder: 'Affiliation'
  },
  nationality: {
    label: 'Nationality',
    type: 'select',
    options: ['Country 1', 'Country 2']
  }
};

interface FormData {
  [key: string]: string;
}

export default function RegistrationForm() {
  const [formData, setFormData] = useState<FormData>({});
  const [tournamentName, setTournamentName] = useState('');
  const [roleCategory, setRoleCategory] = useState('');

  useEffect(() => {
    const fetchTournamentDetails = async () => {
      setTournamentName('Default Tournament');
      setRoleCategory('Default Role');
    };

    fetchTournamentDetails();
  }, []);

  const handleInputChange = (field: string, value: string) => {
    setFormData((prevData) => ({ ...prevData, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    window.location.href = '/registration-filled';
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto w-full max-w-lg space-y-6 overflow-y-scroll rounded-lg bg-white/60 p-8 shadow-lg backdrop-blur-lg"
      style={{ maxHeight: '80vh' }}
    >
      <h1 className="mb-1 text-left text-3xl font-bold text-gray-800">
        Registration Form
      </h1>

      <p className="text-center text-lg text-gray-700">{tournamentName}</p>
      <p className="mb-6 text-center text-sm text-gray-500">{roleCategory}</p>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="relative">
          <Input
            type="text"
            placeholder="First Name"
            value={formData.firstName || ''}
            onChange={(e) => handleInputChange('firstName', e.target.value)}
            className="peer mt-2 text-gray-800"
          />
          <p className="mt-1 text-sm text-gray-500">As per QID/Passport</p>
        </div>

        <div className="relative">
          <Input
            type="text"
            placeholder="Last Name"
            value={formData.lastName || ''}
            onChange={(e) => handleInputChange('lastName', e.target.value)}
            className="peer mt-2 text-gray-800"
          />
          <p className="mt-1 text-sm text-gray-500">As per QID/Passport</p>
        </div>
      </div>

      <div className="relative">
        <PhoneInput
          country={'qa'}
          value={formData.phoneNumber || ''}
          placeholder="Phone Number"
          onChange={(value: string) => handleInputChange('phoneNumber', value)}
          inputClass="!h-14 !w-full !rounded-lg !border !border-gray-300 !bg-white !pr-4 !pb-0 !pt-3 !text-base !text-gray-800 !shadow-sm !transition-colors !focus:border-indigo-500 !focus:ring-1 !focus:ring-indigo-500 !focus-visible:outline-none !placeholder-gray-400"
          buttonClass="!bg-white !border !border-gray-300 !h-14 !pt-3"
          containerClass="phone-input-container"
          dropdownStyle={{
            backgroundColor: 'white',
            color: 'black'
          }}
        />
      </div>

      {Object.entries(staticFields)
        .filter(
          ([key]) =>
            key !== 'firstName' && key !== 'lastName' && key !== 'phoneNumber'
        )
        .map(([key, field]) => (
          <div key={key} className="w-full">
            {field.type === 'text' || field.type === 'email' ? (
              <div className="relative">
                <Input
                  type={field.type}
                  placeholder={field.placeholder}
                  value={formData[key] || ''}
                  onChange={(e) => handleInputChange(key, e.target.value)}
                  className="peer mt-2 text-gray-800"
                />
              </div>
            ) : field.type === 'select' ? (
              <div className="relative">
                <select
                  value={formData[key] || ''}
                  onChange={(e) => handleInputChange(key, e.target.value)}
                  className="h-14 w-full rounded-lg border border-gray-300 bg-white px-2 pb-0 pt-3 text-base text-gray-400 shadow-sm transition-colors focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 focus-visible:outline-none"
                >
                  <option value="" disabled>
                    Select {field.label}
                  </option>
                  {field.options?.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            ) : null}
          </div>
        ))}

      <Button
        type="submit"
        className="w-full bg-red-600 py-3 text-white hover:bg-red-700"
      >
        Register
      </Button>
    </form>
  );
}
