import type { CharacterSpec, ModelFamily } from '../types/sd';

export const DEFAULT_CHARACTER: CharacterSpec = {
  gender: '1girl, solo',
  ageGroup: 'in her early 20s',
  ethnicity: 'Japanese',
  build: 'slim build',
  hairStyle: 'long straight hair',
  hairColor: 'black',
  eyeColor: 'dark brown',
  outfit: 'refined modern casual clothes',
  extra: '',
};

export function buildCharacterPrompt(spec: CharacterSpec, model: ModelFamily): string {
  if (model === 'flux') {
    const isFemale = spec.gender.includes('girl') || spec.gender.includes('woman');
    const isMale = spec.gender.includes('boy') || spec.gender.includes('man');
    const subjectNoun = isFemale ? 'woman' : isMale ? 'man' : 'person';

    const head = [spec.ethnicity, subjectNoun, spec.ageGroup].filter(Boolean).join(' ');
    const details: string[] = [];

    if (spec.build) details.push(`with a ${spec.build}`);
    if (spec.hairColor || spec.hairStyle) {
      const hair = [spec.hairColor, spec.hairStyle].filter(Boolean).join(' ');
      details.push(`having ${hair}`);
    }
    if (spec.eyeColor) details.push(`${spec.eyeColor} eyes`);
    if (spec.outfit) details.push(`wearing ${spec.outfit}`);
    if (spec.extra.trim()) details.push(spec.extra.trim());

    const parts = [`a solo ${head}`.trim(), ...details].filter(Boolean);
    return parts.join(', ');
  }

  const tokens: string[] = [];
  if (spec.gender) tokens.push(spec.gender);
  if (spec.ethnicity) tokens.push(spec.ethnicity);
  if (spec.ageGroup) tokens.push(spec.ageGroup);
  if (spec.build) tokens.push(spec.build);
  if (spec.hairColor && spec.hairStyle) {
    tokens.push(`${spec.hairColor} ${spec.hairStyle}`);
  } else if (spec.hairStyle) {
    tokens.push(spec.hairStyle);
  } else if (spec.hairColor) {
    tokens.push(`${spec.hairColor} hair`);
  }
  if (spec.eyeColor) tokens.push(`${spec.eyeColor} eyes`);
  if (spec.outfit) tokens.push(spec.outfit);
  if (spec.extra.trim()) tokens.push(spec.extra.trim());

  return tokens.join(', ');
}