import toast from 'react-hot-toast';

export const validateEmail = (email: string): boolean => {
  const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const validCharacters = /^[a-zA-Z0-9._@-]*$/;

  if (!email || typeof email !== 'string') {
    toast.error('Email is required');
    return false;
  }

  const trimmedEmail = email.trim();

  if (!trimmedEmail) {
    toast.error('Email is required');
    return false;
  }

  if (!emailPattern.test(trimmedEmail) || !validCharacters.test(trimmedEmail)) {
    toast.error(
      'Please enter a valid email address without spaces or invalid special characters'
    );
    return false;
  }

  // If email is valid
  return true;
};
