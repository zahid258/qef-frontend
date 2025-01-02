import toast from 'react-hot-toast';

export const validateEmail = (email: string): boolean => {
  const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const validCharacters = /^[a-zA-Z0-9._@-]*$/;
  const emailCheck = /^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/;

  if (!email || typeof email !== 'string') {
    toast.error('Email is required');
    return false;
  }

  const trimmedEmail = email.trim();

  if (!trimmedEmail) {
    toast.error('Email is required');
    return false;
  }

  if (!emailPattern.test(trimmedEmail)) {
    toast.error('Please enter a valid email address (e.g., user@example.com)');
    return false;
  }

  if (!validCharacters.test(trimmedEmail)) {
    toast.error(
      'Email contains invalid characters. Only letters, numbers, ".", "_", "@", and "-" are allowed.'
    );
    return false;
  }

  if (!emailCheck.test(trimmedEmail)) {
    toast.error('Invalid email format. "." and "@" cannot be together.');
    return false;
  }

  // If all validations pass
  return true;
};
