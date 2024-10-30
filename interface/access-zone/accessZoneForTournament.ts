export interface IAccessZone {
  zone_id: number;
  tournament_id: number;
  name: string;
  access_zone_color: string;
}

export interface IAccessZoneResponse {
  accessZones: IAccessZone[];
  ok: boolean;
}
