// TESDA EMS NC II Assessment Reviewer - Data Barrel Export
// Central export point for all data modules

// Questions
export { questions } from './questions';
export type { Question } from './questions';

// Scenarios
export { scenarios } from './scenarios';
export type { Scenario, ScenarioStep, ScenarioChoice } from './scenarios';

// Acronyms
export { acronyms } from './acronyms';
export type { Acronym } from './acronyms';

// Radio Communications
export { radioCommsData } from './radio-comms';
export type { RadioProtocol, RadioTerminology, RadioExample, RadioCommsData } from './radio-comms';

// Category lists for easy reference
export const questionCategories = [
  'Patient Assessment',
  'Airway Management',
  'Cardiac Emergencies',
  'Trauma',
  'Medical Emergencies',
  'Obstetric Emergencies',
  'Environmental Emergencies',
  'Pharmacology',
  'EMS Operations',
  'Pediatrics',
] as const;

export const scenarioCategories = [
  'Trauma',
  'Cardiac Emergencies',
  'Pediatrics',
  'Medical Emergencies',
  'Environmental Emergencies',
  'Airway Management',
  'Obstetric Emergencies',
] as const;

export const acronymCategories = [
  'assessment',
  'treatment',
  'communication',
  'anatomy',
  'medication',
  'operations',
  'cardiac',
  'trauma',
  'general',
] as const;

export const difficultyLevels = ['easy', 'medium', 'hard'] as const;
