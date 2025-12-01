/**
 * Financial Advice Dataset Schema
 * Based on financial_advice_dataset_refined.csv
 */

export type AdviceType = 'Generic';

export type Domain =
  | 'Insure'
  | 'Saving'
  | 'Investing'
  | 'Lend'
  | 'Retirement Planning'
  | 'Protection/Investment'
  | 'Behavioural Finance';

export type Priority = 'High' | 'Medium' | 'Low';

export interface FinancialAdvice {
  id: number;
  domain: Domain;
  adviceType: AdviceType;
  guidance: string;
  context: string;
  targetAudience: string;
  priority: Priority;
  disclaimers: string;
  exampleGeneric: string;
  examplePersonalized: string;
}

/**
 * Database table name for the financial advice dataset
 */
export const FINANCIAL_ADVICE_TABLE = 'financial_advice' as const;

/**
 * Type guard to check if a value is a valid Domain
 */
export function isDomain(value: string): value is Domain {
  return [
    'Insure',
    'Saving',
    'Investing',
    'Lend',
    'Retirement Planning',
    'Protection/Investment',
    'Behavioural Finance'
  ].includes(value);
}

/**
 * Type guard to check if a value is a valid Priority
 */
export function isPriority(value: string): value is Priority {
  return ['High', 'Medium', 'Low'].includes(value);
}

/**
 * Mapping from CSV column names to TypeScript property names
 */
export const CSV_TO_TYPE_MAPPING = {
  ID: 'id',
  Domain: 'domain',
  Advice_Type: 'adviceType',
  Guidance: 'guidance',
  Context: 'context',
  Target_Audience: 'targetAudience',
  Priority: 'priority',
  Disclaimers: 'disclaimers',
  Example_Generic: 'exampleGeneric',
  Example_Personalized: 'examplePersonalized'
} as const;
