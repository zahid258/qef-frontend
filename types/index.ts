import { StaticImport } from 'next/dist/shared/lib/get-img-props';
import { StaticImageData } from 'next/image';

export interface NavItem {
  title: string;
  href?: string;
  disabled?: boolean;
  external?: boolean;
  icon: StaticImport | string;
  label?: string;
  description?: string;
  requiredPermissions?: string[];
}

export type AuthFormProps = {
  onNext: () => void;
};

export type BannerProps = {
  image?: string | StaticImageData;
};
