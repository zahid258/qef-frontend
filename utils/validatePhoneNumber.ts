import toast from 'react-hot-toast';

export const validatePhoneNumber = (phoneNumber: string, countryCode: string): boolean => {
  const cleanNumber = phoneNumber.replace(/\D/g, '');

  if (!cleanNumber.trim()) {
    toast.error('Phone number is required');
    return false;
  }

  if (countryCode === '974') {
    const actualNumber = cleanNumber.startsWith('974') 
      ? cleanNumber.slice(3) 
      : cleanNumber;

    const isValidQatarNumber = /^[3567]\d{7}$/.test(actualNumber);

    if (!isValidQatarNumber) {
      toast.error('Please enter a valid Qatar phone number (8 digits starting with 3, 5, 6, or 7)');
      return false;
    }
  }

  return true;
};
