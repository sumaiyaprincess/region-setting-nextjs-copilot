export interface Country {
  name: string;
  code: string;
  isBase: boolean;
  isEnabled: boolean;
}

export interface Region {
  name: string;
  countries: Country[];
  isExpanded: boolean;
}

export interface RegionStats {
  enabled: number;
  total: number;
  base: number;
}
