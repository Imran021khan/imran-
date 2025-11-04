
import type React from 'react';

export interface InputField {
  name: string;
  label: string;
  type: 'number' | 'date';
  placeholder?: string;
  defaultValue?: string;
}

export interface CalculationResult {
  value: string;
  details?: string | React.ReactNode;
}

export interface Calculator {
  id: string;
  name:string;
  description: string;
  categoryId: string;
  inputs: InputField[];
  calculate: (inputs: { [key: string]: string }) => CalculationResult | null;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}
