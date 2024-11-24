import { AuthFormProps } from '@/types';
import Image from 'next/image';
import Logo from '../../public/logo.svg';
import { Button } from '../ui/button';

const CheckEmailForm = ({ onNext }: AuthFormProps) => {
  return (
    <div className="relative z-10 flex w-full max-w-sm flex-col items-center justify-center space-y-4 rounded-lg bg-white/50 p-8 shadow-lg backdrop-blur-md">
      <div className="flex flex-col items-center space-y-4">
        <Image src={Logo} alt="Logo" className="h-24 w-24" />
        <h1 className="text-2xl text-black">Check your email</h1>
        <p className="pt-3 text-center text-sm text-black">
          Don’t worry! It happens. Please enter your email address to recover
          your password.
        </p>
        <Button
          className="ml-auto w-full bg-maroon text-white hover:bg-darkmaroon"
          type="submit"
          onClick={onNext}
        >
          Open email app
        </Button>
      </div>
    </div>
  );
};

export default CheckEmailForm;
