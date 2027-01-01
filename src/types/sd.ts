export type ModelFamily = 'sdxl' | 'pony' | 'sd15' | 'flux';
export type ArtStyle = 'photoreal' | 'anime';
export type TagDialect = 'none' | 'danbooru' | 'e621';

export type TagCategory =
  | 'subject'
  | 'hair'
  | 'expression'
  | 'outfit'
  | 'pose'
  | 'background'
  | 'lighting'
  | 'camera';

export interface TagOption {
  id: string;
  label: string;
  tag: string;
  fluxPhrase?: string;
  category: TagCategory;
  styles?: ArtStyle[];
}

export interface SelectedTag {
  id: string;
  weight: number;
}

export interface LoraEntry {
  id: string;
  name: string;
  weight: number;
  trigger?: string;
  enabled: boolean;
}

export interface CharacterSpec {
  gender: string;
  ageGroup: string;
  race: string;
  ethnicity: string;
  occupation: string;
  faceVibe: string;
  eyeShape: string;
  eyeColor: string;
  skinTone: string;
  makeup: string;
  hairStyle: string;
  bangs: string;
  hairColor: string;
  build: string;
  bustSize: string;
  outfitPreset: string;
  outfit: string;
  footwear: string;
  accessories: string;
  heldItem: string;
  extra: string;
}

export interface SavedCharacter {
  id: string;
  name: string;
  spec: CharacterSpec;
  updatedAt: string;
}

export interface ModelSpec {
  id: ModelFamily;
  name: string;
  uiPreset: 'xl' | 'sd' | 'flux';
  supportsNegative: boolean;
  supportsWeights: boolean;
  recommendedSize: {
    square: string;
    portrait: string;
    landscape: string;
  };
  steps: string;
  cfg: string;
  sampler: string;
  note: string;
}

export interface HistoryItem {
  id: string;
  timestamp: string;
  model: ModelFamily;
  style: ArtStyle;
  positive: string;
  negative: string;
}

export interface PromptConfig {
model: ModelFamily;
  style: ArtStyle;
  useQualityTags: boolean;
  useNegativePreset: boolean;
  useDanbooruMode?: boolean;      // 後方互換用
  tagDialect?: TagDialect;        // 追加: 'none' | 'danbooru' | 'e621'
  danbooruUnderscore?: boolean;
  eraMetaTag?: string;            // 追加: 年代メタタグ
  styleMetaTag?: string;          // 追加: 画風メタタグ
  selectedTags: SelectedTag[];
  customPositive: string;
  customNegative: string;
  loras?: LoraEntry[];
}

export interface SavedPreset extends PromptConfig {
  id: string;
  name: string;
  updatedAt: string;
}

export interface SamplePreset extends PromptConfig {
  id: string;
  name: string;
  description: string;
}