export type PrimarySection = 'home' | 'dysphagia' | 'communication' | 'reference';

export type DysphagiaStepId =
  | 'pre-screen'
  | 'intro-swallow'
  | 'cbsa'
  | 'edu-dysphagia'
  | 'consent-instrumental'
  | 'iddsi-plan';

export type CommunicationStepId =
  | 'intro-comm'
  | 'comm-screen'
  | 'edu-comm'
  | 'comm-strategies'
  | 'low-tech-aac'
  | 'aphasia-nz';

export type ReferenceTopicId =
  | 'cranial-nerves'
  | 'iddsi-testing'
  | 'risk-feeding'
  | 'aphasia-motor-diff'
  | 'trach-oral-care';

export type DrinkIddsiLevel = 'nbm' | '0' | '1' | '2' | '3' | '4';
export type FoodIddsiLevel = 'nbm' | '3' | '4' | '5' | '6' | '7-ec' | '7';

export type CommConditionId = 'aphasia' | 'apraxia' | 'dysarthria';

export type PaperSizeOption = 'A4' | 'A5';

export type PrintableDocId =
  | 'edu-dysphagia'
  | 'consent-fees'
  | 'consent-vfss'
  | 'iddsi-handout'
  | 'iddsi-bed-sign'
  | 'edu-aphasia'
  | 'edu-apraxia'
  | 'edu-dysarthria'
  | 'comm-strategies'
  | 'aac-yesno'
  | 'aac-needs'
  | 'aac-pain'
  | 'aac-alphabet'
  | 'aphasia-nz-referral';

export interface ClinicianProfile {
  clinicianName: string;
  roleTitle: string;
  hospitalOrDistrict: string;
  contactExtOrPhone: string;
  email: string;
}

export interface PatientSessionContext {
  patientFirstName: string;
  wardOrBed: string;
  preferredGreeting: 'english' | 'bilingual';
  recommendedDrink: DrinkIddsiLevel;
  recommendedFood: FoodIddsiLevel;
  selectedSwallowStrategies: string[];
  swallowCustomNote: string;
  suspectedCommConditions: CommConditionId[];
  selectedCommStrategies: string[];
  commCustomNote: string;
}

export interface IddsiLevelInfo {
  id: string;
  numberLabel: string;
  name: string;
  teReoHint?: string;
  category: 'drink' | 'food';
  colorHex: string;
  textColorHex: string;
  borderHex: string;
  softBgHex: string;
  healthEdCode?: string;
  shortSummary: string;
  whatItLooksLike: string;
  bedsideTest: string;
  safeExamples: string[];
  avoidItems: string[];
}
