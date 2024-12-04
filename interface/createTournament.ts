export interface ICreateTournamentResponse {
  statusCode: number;
  body: {
    message: string;
    tournament?: {
      official_full_name: string;
      short_name: string;
      start_date: Date;
      end_date: Date;
      location: string;
      status: string;
    };
  };
}

export interface ICreateTournamentRequest {
  email: string;
  official_full_name: string;
  short_name: string;
  start_date: Date;
  end_date: Date;
  location: string;
  status: string;
}

export interface IUpdateTournamentRequest {
  tournament_id: string;
  email: string;
  official_full_name: string;
  short_name: string;
  start_date: Date;
  end_date: Date;
  location: string;
  status: string;
}
