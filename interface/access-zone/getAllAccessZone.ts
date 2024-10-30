export interface IAccessZone {
  zone_id: number;
  tournament_id: number;
  name: string;
  abbreviation: string;
  icon: string | null;
  requires_approval: boolean;
  is_protected: boolean;
  status: string;
  access_zone_color?: string;
  created_at: string;
  updated_at: string;
}

export interface IAccessZoneResponse {
  accessZones: {
    totalItems: number;
    totalPages: number;
    currentPage: number;
    accessZones: IAccessZone[];
  };
  ok: boolean;
}
