export interface IAccessZone {
  zoneId: number;
  zoneName: string;
}

export interface ISupervisor {
  firstName: string;
  lastName: string;
  email: string;
}

export interface ISubRoleCategory {
  subRoleCategoryId: number;
  engName: string;
  arbName: string;
  maxUsers: number;
  supervisor: ISupervisor;
  accessZones: IAccessZone[];
}

export interface ICreateSubRoleCategoryResponse {
  ok: boolean;
  message: string;
  data: ISubRoleCategory;
}

export interface UseCreateSubRoleCategoryOptions {
  token: string;
  roleCategoryId: number;
  engName: string;
  arbName: string;
  maxUsers: number;
  supervisor: ISupervisor;
  accessZones: string[];
}
