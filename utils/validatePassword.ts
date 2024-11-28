import toast from 'react-hot-toast';

const PASSWORD_PATTERN = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,12}$/;

export const validatePassword = (password: string, showToast: boolean = true): boolean => {
  if (!password.trim()) {
    if (showToast) toast.error('Password is required');
    return false;
  }

  if (!PASSWORD_PATTERN.test(password)) {
    if (showToast) {
      toast.error(
        'Password must be 8-12 characters and include at least one uppercase letter, lowercase letter, number, and special character'
      );
    }
    return false;
  }

  return true;
};
