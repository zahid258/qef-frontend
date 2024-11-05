export interface BadgeTemplateFields {
  logo: string;
  size: string;
  color: string;
  status: string;
  tournamentId: string;
}

export interface BadgeTemplate {
  badge_template_id: number;
  template_name: string;
  fields: BadgeTemplateFields;
  created_at: string;
  updated_at: string;
}

export interface GetBadgeTemplatesResponse {
  templates: BadgeTemplate[];
  ok: boolean;
}
