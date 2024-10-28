export interface IFormField {
  field_id: number;
  field_name: string;
  input_type: string;
  font_weight: number;
  is_required: boolean;
}

export interface ISubRoleCategory {
  id: number;
  name: string;
}

export interface IFormFieldsResponse {
  formFields: IFormField[];
  roleCategory: string;
  tournamentName: string;
  subRoleCategories: ISubRoleCategory[];
  ok: boolean;
}
