// IDuplicateTournamentRequest.ts
export interface IDuplicateTournamentRequest {
  official_full_name?: string;
  short_name?: string;
  start_date?: string;
  end_date?: string;
  location?: string;
  status?: string;
  duplicateAccessZones?: boolean;
  duplicateRoleCategories?: boolean;
}

// IDuplicateTournamentResponse.ts
export interface IDuplicateTournamentResponse {
  message: string;
}
