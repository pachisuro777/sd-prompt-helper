import { MODEL_SPECS, NEGATIVE_PRESETS, QUALITY_TAGS, TAG_OPTIONS } from '../data/presets';
import type { ArtStyle, ModelFamily, SelectedTag } from '../types/sd';

function formatWeightedTag(text: string, weight: number, supportsWeights: boolean): string {
  if (!supportsWeights || Math.abs(weight - 1.0) < 0.01) {
    return text;
  }
  return `(${text}:${weight.toFixed(1)})`;
}

export function buildPositivePrompt(params: {
  model: ModelFamily;
  style: ArtStyle;
  useQualityTags: boolean;
  selectedTags: SelectedTag[];
  customPositive: string;
}): string {
  const { model, style, useQualityTags, selectedTags, customPositive } = params;
  const spec = MODEL_SPECS[model];
  const optionMap = new Map(TAG_OPTIONS.map((t) => [t.id, t]));

  if (model === 'flux') {
    const prefix = useQualityTags ? QUALITY_TAGS.flux[style][0] : '';
    const phrases = selectedTags
      .map((s) => {
        const opt = optionMap.get(s.id);
        return opt ? opt.fluxPhrase ?? opt.tag : '';
      })
      .filter(Boolean);

    const parts: string[] = [];
    if (prefix) parts.push(prefix);
    if (phrases.length > 0) parts.push(phrases.join(', '));
    if (customPositive.trim()) parts.push(customPositive.trim());

    const joined = parts.join(' ').trim();
    return joined ? (joined.endsWith('.') ? joined : `${joined}.`) : '';
  }

  const tokens: string[] = [];
  if (useQualityTags) {
    tokens.push(...QUALITY_TAGS[model][style]);
  }

  for (const s of selectedTags) {
    const opt = optionMap.get(s.id);
    if (!opt) continue;
    tokens.push(formatWeightedTag(opt.tag, s.weight, spec.supportsWeights));
  }

  if (customPositive.trim()) {
    tokens.push(customPositive.trim());
  }

  return tokens.join(', ');
}

export function buildNegativePrompt(params: {
  model: ModelFamily;
  style: ArtStyle;
  useNegativePreset: boolean;
  customNegative: string;
}): string {
  const { model, style, useNegativePreset, customNegative } = params;
  if (!MODEL_SPECS[model].supportsNegative) {
    return '';
  }

  const parts: string[] = [];
  if (useNegativePreset) {
    parts.push(NEGATIVE_PRESETS[style]);
  }
  if (customNegative.trim()) {
    parts.push(customNegative.trim());
  }
  return parts.join(', ');
}