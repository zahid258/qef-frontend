import { Key } from 'readline';

export interface IUserResponse {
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
  qid: string;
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
  printStatus: boolean;
  printCount: number;
  collected: boolean;
  createdAt: Date;
  accessZones?: IAccessZone[];
  hasProtectedAccess?: boolean;
  badge?: any;
  feiNumber?: string;
}

export interface IAccessZone {
  zone_id: number;
  name: string;
  access_zone_color: string;
  abbreviation: string;
  icon: string;
}

export interface IBadge {
  logo: string;
  size: string;
  color: string;
  status: string;
  tournamentId: string;
}

export interface IUsersBatchResponse {
  users: IUserResponse[];
  ok: boolean;
}
