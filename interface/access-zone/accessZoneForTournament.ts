export interface IAccessZone {
  status: string;
  zone_id: number;
  tournament_id: number;
  name: string;
  color: string;
  access_zone_color?: string;
}

export interface IAccessZoneResponse {
  accessZones: IAccessZone[];
  ok: boolean;
}
