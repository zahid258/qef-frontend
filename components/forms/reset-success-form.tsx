import Image from 'next/image';
import Link from 'next/link';
import Logo from '../../public/logo.svg';
import { Button } from '../ui/button';

const ResetSuccessForm = () => {
  return (
    <div className="relative z-10 flex w-full max-w-sm flex-col items-center justify-center space-y-4 rounded-lg bg-white/50 p-8 shadow-lg backdrop-blur-md">
      <div className="flex flex-col items-center space-y-4">
        <Image src={Logo} alt="Logo" className="h-24 w-24" />
        <h1 className="text-2xl text-black">Password has been reset</h1>
        <p className="pt-3 text-center text-sm text-black">
          You have successfully reset your password. Please use your new
          password when logging in.
        </p>
        <Link href="/">
          <Button
            className="ml-auto w-full bg-maroon text-white hover:bg-darkmaroon"
            type="submit"
          >
            Back to login
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default ResetSuccessForm;
