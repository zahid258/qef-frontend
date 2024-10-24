export interface IFormField {
  field_id: number;
  field_name: string;
  input_type: string;
  font_weight: number;
  is_required: boolean;
  created_at: string;
  updated_at: string;
}

export interface IFormFieldResponse {
  message: string;
  data: IFormField[];
  ok: boolean;
}
