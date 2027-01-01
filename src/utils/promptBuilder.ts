import {
  MODEL_SPECS,
  NEGATIVE_PRESETS,
  PONY_NEGATIVE_PREFIX,
  QUALITY_TAGS,
  TAG_OPTIONS,
} from '../data/presets';
import type { ArtStyle, LoraEntry, ModelFamily, SelectedTag, TagDialect } from '../types/sd';
import { normalizeTagDialect } from './danbooruConverter';

function formatWeightedTag(text: string, weight: number, supportsWeights: boolean): string {
  if (!supportsWeights || Math.abs(weight - 1.0) < 0.01) {
    return text;
  }
  return `(${text}:${weight.toFixed(1)})`;
}

function buildLoraTokens(loras: LoraEntry[]): { triggers: string[]; tags: string[] } {
  const triggers: string[] = [];
  const tags: string[] = [];
  for (const lora of loras) {
    if (!lora.enabled) continue;
    const cleanName = lora.name.trim();
    if (!cleanName) continue;
    tags.push(`<lora:${cleanName}:${lora.weight.toFixed(2)}>`);
    if (lora.trigger && lora.trigger.trim()) {
      triggers.push(lora.trigger.trim());
    }
  }
  return { triggers, tags };
}

export function buildPositivePrompt(params: {
  model: ModelFamily;
  style: ArtStyle;
  useQualityTags: boolean;
  tagDialect?: TagDialect;
  danbooruUnderscore?: boolean;
  eraMetaTag?: string;
  styleMetaTag?: string;
  characterPrompt?: string;
  selectedTags: SelectedTag[];
  customPositive: string;
  loras?: LoraEntry[];
}): string {
  const {
    model,
    style,
    useQualityTags,
    tagDialect = 'none',
    danbooruUnderscore = false,
    eraMetaTag = '',
    styleMetaTag = '',
    characterPrompt = '',
    selectedTags,
    customPositive,
    loras = [],
  } = params;

  const spec = MODEL_SPECS[model];
  const optionMap = new Map(TAG_OPTIONS.map((t) => [t.id, t]));
  const { triggers, tags: loraTags } = buildLoraTokens(loras);

  if (model === 'flux') {
    const prefix = useQualityTags ? QUALITY_TAGS.flux[style][0] : '';
    const phrases = selectedTags
      .map((s) => {
        const opt = optionMap.get(s.id);
        return opt ? opt.fluxPhrase ?? opt.tag : '';
      })
      .filter(Boolean);

    const bodyParts: string[] = [];
    if (characterPrompt.trim()) bodyParts.push(characterPrompt.trim());
    if (phrases.length > 0) bodyParts.push(phrases.join(', '));
    if (triggers.length > 0) bodyParts.push(triggers.join(', '));
    if (customPositive.trim()) bodyParts.push(customPositive.trim());

    const parts: string[] = [];
    if (prefix) parts.push(prefix);
    if (bodyParts.length > 0) parts.push(bodyParts.join(', '));

    let sentence = parts.join(' ').trim();
    if (sentence && !sentence.endsWith('.')) {
      sentence = `${sentence}.`;
    }
    if (loraTags.length > 0) {
      sentence = sentence ? `${sentence} ${loraTags.join(' ')}` : loraTags.join(' ');
    }
    return sentence;
  }

  const tokens: string[] = [];
  if (useQualityTags) {
    tokens.push(...QUALITY_TAGS[model][style]);
  }
  if (eraMetaTag.trim()) {
    tokens.push(eraMetaTag.trim());
  }
  if (styleMetaTag.trim()) {
    tokens.push(styleMetaTag.trim());
  }
  if (characterPrompt.trim()) {
    tokens.push(characterPrompt.trim());
  }

  for (const s of selectedTags) {
    const opt = optionMap.get(s.id);
    if (!opt) continue;
    tokens.push(formatWeightedTag(opt.tag, s.weight, spec.supportsWeights));
  }

  if (triggers.length > 0) {
    tokens.push(...triggers);
  }
  if (customPositive.trim()) {
    tokens.push(customPositive.trim());
  }
  if (loraTags.length > 0) {
    tokens.push(...loraTags);
  }

  if (tagDialect !== 'none') {
    return normalizeTagDialect(tokens, tagDialect, danbooruUnderscore).join(', ');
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
    const baseNeg =
      model === 'pony'
        ? `${PONY_NEGATIVE_PREFIX}${NEGATIVE_PRESETS[style]}`
        : NEGATIVE_PRESETS[style];
    parts.push(baseNeg);
  }
  if (customNegative.trim()) {
    parts.push(customNegative.trim());
  }
  return parts.join(', ');
}