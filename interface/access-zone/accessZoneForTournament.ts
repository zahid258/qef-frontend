export interface IAccessZone {
  zone_id: number;
  tournament_id: number;
  name: string;
}

export interface IAccessZoneResponse {
  accessZones: IAccessZone[];
  ok: boolean;
}
