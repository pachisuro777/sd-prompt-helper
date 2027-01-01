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
  label: string;       // UI表示用（日本語）
  tag: string;         // SDXL / SD1.5 用英語タグ
  fluxPhrase?: string; // FLUX用の自然な英語表現（未指定時はtagを使用）
  category: TagCategory;
  styles?: ArtStyle[]; // 未指定時は両スタイル対応
}

export interface SelectedTag {
  id: string;
  weight: number; // 0.7 〜 1.5（1.0は修飾なし）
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