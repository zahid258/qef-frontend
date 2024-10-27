export interface IFormField {
  field_id: number;
  field_name: string;
  input_type: string;
  font_weight: number;
  is_required: boolean;
}

export interface IFormFieldsResponse {
  formFields: IFormField[];
  roleCategory: string;
  tournamentName: string;
  ok: boolean;
}
