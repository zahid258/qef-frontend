export interface IAccessZone {
  zone_id: number;
  name: string;
}

export interface ISubrole {
  sub_role_category_id: number;
  eng_name: string;
  arb_name: string;
  AccessZones: IAccessZone[];
}

export interface ISubrolesResponse {
  message: string;
  data: ISubrole[];
  ok: boolean;
}
