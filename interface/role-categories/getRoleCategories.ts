import { Key } from 'readline';

export interface IUser {
  comment: any;
  qid: string;
  phone_number?: string;
  userId: Key;
  regNumber: string;
  firstName: string;
  lastName: string;
  arbFirstName?: string;
  arbLastName?: string;
  roleCategoryName: string;
  subRoleName: string;
  profileImage: string;
  phoneNumber: string;
  passportNumber: string;
  nationality: string;
  gender: string;
  supervisor: string;
  affiliation: string;
  designation: string;
  id: string;
  first_name: string;
  last_name: string;
  name: string;
  email: string;
  roleCategoryId: string;
  roleCategory: string;
  subRoleCategoryId: string;
  subRoleCategory: string;
  status: string;
  rejectedReason: string;
  badgeStatus?: string;
  printStatus: boolean;
  printCount: number;
  collected: boolean;
  createdAt: Date;
  accessZones?: any[];
  assignAccessZones?: any[];
  hasProtectedAccess?: boolean;
  badge?: any;
  feiNumber?: string;
}

export interface ISubRoleCategory {
  sub_role_category_id: number;
  eng_name: string;
  arb_name: string;
  max_users: number;
}

export interface IRoleCategory {
  role_category_id: number;
  tournament_id: number;
  admin_id: number;
  eng_name: string;
  arb_name: string;
  status: boolean;
  form_link: string;
  created_at: string;
  updated_at: string;
  Admins: IUser[];
  Creator: IUser;
  SubRoleCategories: ISubRoleCategory[];
}

export interface IRoleCategoryData {
  data: IRoleCategory[];
  totalItems: number;
  totalPages: number;
}

export interface IRoleCategoriesResponse {
  message: string;
  data: IRoleCategoryData;
  ok: boolean;
}
