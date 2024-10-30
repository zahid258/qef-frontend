export interface IAdmin {
  user_id: number;
  first_name: string;
  last_name: string;
  email: string;
}

export interface ISupervisor {
  first_name: string;
  last_name: string;
  email: string;
}

export interface IAccessZone {
  zone_id: number;
  name: string;
  access_zone_color: string;
}

export interface ISubRoleCategory {
  sub_role_category_id: number;
  eng_name: string;
  arb_name: string;
  max_users: number;
  supervisor_id: number;
  supervisor: ISupervisor;
  AccessZones: IAccessZone[];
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
  Admins: IAdmin[];
  SubRoleCategories: ISubRoleCategory[];
}

export interface IRoleCategoryDetailsResponse {
  message: string;
  data: {
    roleCategory: IRoleCategory;
  };
  ok: boolean;
}
