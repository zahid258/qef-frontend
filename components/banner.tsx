import Image from 'next/image';
import { BannerProps } from '@/types';
import LoginBanner from '../public/login-banner.jpeg';

const Banner = ({ image }: BannerProps) => {
  return (
    <div className="absolute inset-0 z-0 h-full w-full">
      <Image
        src={image || LoginBanner}
        alt="Background Image"
        layout="fill"
        className="object-cover object-center opacity-90"
      />
      <div className="absolute inset-0 bg-white/20" />
    </div>
  );
};

export default Banner;
