import type { CharacterSpec, ModelFamily } from '../types/sd';

export const DEFAULT_CHARACTER: CharacterSpec = {
  gender: '',
  ageGroup: '',
  race: '',
  ethnicity: '',
  occupation: '',
  faceVibe: '',
  eyeShape: '',
  eyeColor: '',
  skinTone: '',
  makeup: '',
  hairStyle: '',
  bangs: '',
  hairColor: '',
  build: '',
  bustSize: '',
  outfitPreset: '',
  outfit: '',
  footwear: '',
  accessories: '',
  heldItem: '',
  extra: '',
};

function adjustAgePronoun(ageGroup: string, gender: string): string {
  if (!ageGroup) return '';
  if (gender.includes('boy') || gender.includes('man')) {
    return ageGroup.replace(/\bher\b/g, 'his');
  }
  if (!gender.includes('girl') && !gender.includes('woman')) {
    return ageGroup.replace(/\bher\b/g, 'their');
  }
  return ageGroup;
}

function prefixVerbIfNeeded(text: string, verb: 'wearing' | 'holding'): string {
  const trimmed = text.trim();
  if (!trimmed) return '';
  const regex = new RegExp(`^${verb}\\b`, 'i');
  return regex.test(trimmed) ? trimmed : `${verb} ${trimmed}`;
}

export function buildCharacterPrompt(spec: CharacterSpec, model: ModelFamily): string {
  const s: CharacterSpec = { ...DEFAULT_CHARACTER, ...spec };

  // 全項目が未入力の場合は空文字を返す（FLUXでの "a solo person." 誤出力を防止）
  const hasAnyValue = Object.values(s).some((v) => v.trim().length > 0);
  if (!hasAnyValue) {
    return '';
  }

  const ageGroup = adjustAgePronoun(s.ageGroup, s.gender);

  if (model === 'flux') {
    const isFemale = s.gender.includes('girl') || s.gender.includes('woman');
    const isMale = s.gender.includes('boy') || s.gender.includes('man');
    const subjectNoun = isFemale ? 'woman' : isMale ? 'man' : 'person';

    const coreIdentity = [s.ethnicity, s.race, subjectNoun, s.occupation, ageGroup]
      .filter(Boolean)
      .join(' ');

    const details: string[] = [];
    if (s.faceVibe) details.push(`with ${s.faceVibe}`);
    if (s.skinTone) details.push(s.skinTone);
    if (s.makeup) details.push(s.makeup);
    if (s.build) details.push(`a ${s.build}`);
    if (s.bustSize) details.push(s.bustSize);

    const hairParts = [s.hairColor, s.hairStyle, s.bangs].filter(Boolean);
    if (hairParts.length > 0) details.push(`having ${hairParts.join(', ')}`);

    const eyeParts = [s.eyeShape, s.eyeColor ? `${s.eyeColor} eyes` : ''].filter(Boolean);
    if (eyeParts.length > 0) details.push(eyeParts.join(', '));

    const outfitParts = [s.outfitPreset, s.outfit.trim()].filter(Boolean);
    if (outfitParts.length > 0) {
      details.push(prefixVerbIfNeeded(outfitParts.join(', '), 'wearing'));
    }
    if (s.footwear.trim()) {
      details.push(prefixVerbIfNeeded(s.footwear, 'wearing'));
    }
    if (s.accessories.trim()) {
      details.push(`with ${s.accessories.trim()}`);
    }
    if (s.heldItem.trim()) {
      details.push(prefixVerbIfNeeded(s.heldItem, 'holding'));
    }
    if (s.extra.trim()) details.push(s.extra.trim());

    const parts = [`a solo ${coreIdentity}`.trim(), ...details].filter(Boolean);
    return parts.join(', ');
  }

  const tokens: string[] = [];
  if (s.gender) tokens.push(s.gender);
  if (s.race) tokens.push(s.race);
  if (s.ethnicity) tokens.push(s.ethnicity);
  if (ageGroup) tokens.push(ageGroup);
  if (s.occupation) tokens.push(s.occupation);
  if (s.faceVibe) tokens.push(s.faceVibe);
  if (s.skinTone) tokens.push(s.skinTone);
  if (s.makeup) tokens.push(s.makeup);
  if (s.build) tokens.push(s.build);
  if (s.bustSize) tokens.push(s.bustSize);

  if (s.hairColor && s.hairStyle) {
    tokens.push(`${s.hairColor} ${s.hairStyle}`);
  } else if (s.hairStyle) {
    tokens.push(s.hairStyle);
  } else if (s.hairColor) {
    tokens.push(`${s.hairColor} hair`);
  }
  if (s.bangs) tokens.push(s.bangs);

  if (s.eyeShape) tokens.push(s.eyeShape);
  if (s.eyeColor) tokens.push(`${s.eyeColor} eyes`);

  if (s.outfitPreset) tokens.push(s.outfitPreset);
  if (s.outfit.trim()) tokens.push(s.outfit.trim());
  if (s.footwear.trim()) tokens.push(s.footwear.trim());
  if (s.accessories.trim()) tokens.push(s.accessories.trim());
  if (s.heldItem.trim()) tokens.push(s.heldItem.trim());
  if (s.extra.trim()) tokens.push(s.extra.trim());

  return tokens.join(', ');
}