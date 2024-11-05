export interface IBadgeTemplate {
  template_name: string;
  fields: IBadgeFields;
}

export interface IBadgeFields {
  color: string;
  size: string;
  logo: string;
  tournamentId: string;
  status: 'active' | 'in-active';
}
