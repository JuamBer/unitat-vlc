
export type UnitCategory = 'distance' | 'weight' | 'volume' | 'area';

export interface ConverterOutput {
  unit: string;
  factor: number;
}

export interface ConverterConfig {
  id: UnitCategory;
  label: string;
  inputUnit: string;
  outputs: ConverterOutput[];
  icon: string;
  description: string;
  fact: string;
}
