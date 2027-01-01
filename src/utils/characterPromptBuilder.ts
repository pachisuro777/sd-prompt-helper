import type { CharacterSpec, ModelFamily } from '../types/sd';

export const DEFAULT_CHARACTER: CharacterSpec = {
  gender: '1girl, solo',
  ageGroup: 'in her early 20s',
  race: '',
  ethnicity: 'Japanese',
  occupation: '',
  faceVibe: '',
  build: 'slim build',
  hairStyle: 'long straight hair',
  hairColor: 'black',
  eyeColor: 'dark brown',
  outfit: 'refined modern casual clothes',
  accessories: '',
  extra: '',
};

export function buildCharacterPrompt(spec: CharacterSpec, model: ModelFamily): string {
  const s: CharacterSpec = { ...DEFAULT_CHARACTER, ...spec };

  if (model === 'flux') {
    const isFemale = s.gender.includes('girl') || s.gender.includes('woman');
    const isMale = s.gender.includes('boy') || s.gender.includes('man');
    const subjectNoun = isFemale ? 'woman' : isMale ? 'man' : 'person';

    const coreIdentity = [s.ethnicity, s.race, subjectNoun, s.occupation, s.ageGroup]
      .filter(Boolean)
      .join(' ');

    const details: string[] = [];
    if (s.faceVibe) details.push(`with ${s.faceVibe}`);
    if (s.build) details.push(`a ${s.build}`);
    if (s.hairColor || s.hairStyle) {
      const hair = [s.hairColor, s.hairStyle].filter(Boolean).join(' ');
      details.push(`having ${hair}`);
    }
    if (s.eyeColor) details.push(`${s.eyeColor} eyes`);
    if (s.outfit) details.push(`wearing ${s.outfit}`);
    if (s.accessories) details.push(`with ${s.accessories}`);
    if (s.extra.trim()) details.push(s.extra.trim());

    const parts = [`a solo ${coreIdentity}`.trim(), ...details].filter(Boolean);
    return parts.join(', ');
  }

  const tokens: string[] = [];
  if (s.gender) tokens.push(s.gender);
  if (s.race) tokens.push(s.race);
  if (s.ethnicity) tokens.push(s.ethnicity);
  if (s.ageGroup) tokens.push(s.ageGroup);
  if (s.occupation) tokens.push(s.occupation);
  if (s.faceVibe) tokens.push(s.faceVibe);
  if (s.build) tokens.push(s.build);

  if (s.hairColor && s.hairStyle) {
    tokens.push(`${s.hairColor} ${s.hairStyle}`);
  } else if (s.hairStyle) {
    tokens.push(s.hairStyle);
  } else if (s.hairColor) {
    tokens.push(`${s.hairColor} hair`);
  }

  if (s.eyeColor) tokens.push(`${s.eyeColor} eyes`);
  if (s.outfit) tokens.push(s.outfit);
  if (s.accessories) tokens.push(s.accessories);
  if (s.extra.trim()) tokens.push(s.extra.trim());

  return tokens.join(', ');
}