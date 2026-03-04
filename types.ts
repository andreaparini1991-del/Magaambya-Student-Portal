
export interface Milestone {
  lv: number;
  title: string;
  short_description: string;
  extended_description: string;
  feat_id?: string;
}

export interface GeneralBenefit {
  lv: number;
  title: string;
  short_description: string;
  extended_description: string;
}

export interface Branch {
  id: string;
  name: string;
  description: string;
  skills: string[];
  milestones: Milestone[];
}

export interface LibraryFeat {
  name: string;
  effect_summary: string;
}

export interface Activity {
  name: string;
  rule_summary: string;
  extended_description: string;
  requirements?: string;
  icon_hint: string;
}

export interface Student {
  name: string;
  branchId: string;
  bonus_perk: string;
  personality_tag: string;
  image_ref: string;
  notable_skills: string[];
}

export interface Course {
  subject: string;
  skills: string;
  master: string;
  year: number;
}

export interface RemoteCharacter {
  name: string;
  "Livello"?: string;
  "Primaria"?: string;
  "Liv Primaria"?: string;
  "Secondaria"?: string;
  "Liv Secondaria"?: string;
  [key: string]: string | undefined;
}

export interface MagaambyaData {
  branches: Branch[];
  generalProgression: GeneralBenefit[];
  library: Record<string, LibraryFeat>;
  activities: Activity[];
  students: Student[];
  curriculum: Record<string, Course[]>;
  standardDCs: Record<number, number>;
  dcAdjustments: Record<string, number>;
}
