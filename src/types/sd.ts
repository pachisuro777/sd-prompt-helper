export type ModelFamily = 'sdxl' | 'sd15' | 'flux';
export type ArtStyle = 'photoreal' | 'anime';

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
  selectedTags: SelectedTag[];
  customPositive: string;
  customNegative: string;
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