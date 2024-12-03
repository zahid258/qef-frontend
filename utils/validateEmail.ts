import toast from 'react-hot-toast';

export const validateEmail = (email: string): boolean => {
  const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const validCharacters = /^[a-zA-Z0-9._@-]*$/;

  if (!email.trim()) {
    toast.error('Email is required');
    return false;
  }

  if (!emailPattern.test(email)||!validCharacters.test(email)) {
    toast.error(
      'Please enter a valid email address without spaces or invalid special characters'
    );
    return false;
  }

  // If email is valid
  return true;
};
