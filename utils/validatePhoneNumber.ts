import toast from 'react-hot-toast';

export const validatePhoneNumber = (phoneNumber: string): boolean => {
  // Remove any non-digit characters
  const cleanNumber = phoneNumber.replace(/\D/g, '');

  // Check if the number starts with Qatar country code (974)
  const startsWithCountryCode = cleanNumber.startsWith('974');

  // Get the actual phone number without country code
  const actualNumber = startsWithCountryCode 
    ? cleanNumber.slice(3) 
    : cleanNumber;

  // Check if it's 8 digits and starts with valid prefix
  const isValidQatarNumber = /^[3567]\d{7}$/.test(actualNumber);

  if (!phoneNumber.trim()) {
    toast.error('Phone number is required');
    return false;
  }

  if (!isValidQatarNumber) {
    toast.error('Please enter a valid Qatar phone number (8 digits starting with 3, 5, 6, or 7)');
    return false;
  }

  return true;
};
