export interface NovaPoshtaResponse<T> {
  success: boolean;
  data: T[];
  errors: string[];
  warnings: string[];
  info: string[];
}

export interface NovaPoshtaCity {
  Ref: string;
  Description: string;
  AreaDescription: string;
  SettlementTypeDescription: string;
}

export interface NovaPoshtaStreet {
  Ref: string;
  Description: string;
  StreetsType: string;
}
