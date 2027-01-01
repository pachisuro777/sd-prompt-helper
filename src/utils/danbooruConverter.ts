import type { TagDialect } from '../types/sd';

// 自然英語フレーズ → Danbooru準拠タグの変換辞書
const PHRASE_TO_DANBOORU: Record<string, string> = {
  'japanese woman': 'japanese',
  'japanese man': 'japanese',
  'woman in her 20s': 'young woman',
  'in her early 20s': 'young woman',
  'in her late 20s': 'mature female',
  'in her 30s': 'mature female',
  'late teens': 'teenage',
  'slim build': 'slender',
  'average build': 'medium build',
  'petite, slender build': 'petite, slender',
  'tall, model proportions': 'tall',
  'athletic build, toned': 'athletic, toned',
  'refined modern casual clothes': 'casual',
  'modern casual clothes': 'casual',
  'soft natural smile': 'smile, gentle smile',
  'calm expression': 'calm, expressionless',
  'wearing glasses': 'glasses',
  'wearing sunglasses': 'sunglasses',
  'wearing a beret': 'beret',
  'wearing sneakers': 'sneakers',
  'wearing leather loafers': 'loafers',
  'wearing leather boots': 'boots',
  'wearing high heels': 'high heels',
  'holding a coffee cup': 'holding cup, coffee',
  'holding a smartphone': 'holding phone, smartphone',
  'holding a book': 'holding book',
  'holding a dslr camera': 'holding camera',
  'holding an umbrella': 'holding umbrella',
  'holding a sword': 'holding sword',
  'holding a magic staff': 'holding staff',
  'cozy cafe interior, wooden table': 'cafe, indoors, wooden table',
  'soft natural lighting': 'natural lighting, soft lighting',
  'golden hour, warm sunlight, rim light': 'sunset, backlighting, warm lighting',
  'cinematic lighting, volumetric light': 'cinematic lighting, volumetric lighting',
  '85mm lens, shallow depth of field, bokeh': 'depth of field, bokeh',
  '35mm lens, candid photo': 'depth of field',
};

// Danbooru / 自然英語 → e621準拠タグの変換辞書
const PHRASE_TO_E621: Record<string, string> = {
  ...PHRASE_TO_DANBOORU,
  '1girl': 'female',
  '1boy': 'male',
  'androgynous person': 'ambiguous gender',
  'cat ears': 'feline, anthro',
  'fox ears': 'fox, vulpine, anthro',
  'animal ears': 'anthro',
  'kemonomimi': 'anthro, fur',
  'looking at viewer': 'looking at viewer',
  'upper body': 'bust portrait',
  'full body': 'full-length portrait',
  'slim build': 'slim',
  'athletic build': 'athletic',
};

export interface QuickTagOption {
  label: string;
  tag: string;
}

// DanbooruモードON時の定番タグ
export const DANBOORU_QUICK_TAGS: QuickTagOption[] = [
  { label: '高解像度 (absurdres)', tag: 'absurdres' },
  { label: '膝上ショット (cowboy shot)', tag: 'cowboy shot' },
  { label: '顔アップ (portrait)', tag: 'portrait' },
  { label: '見上げ構図 (from below)', tag: 'from below' },
  { label: '見下ろし構図 (from above)', tag: 'from above' },
  { label: '斜め構図 (dutch angle)', tag: 'dutch angle' },
  { label: '被写界深度 (depth of field)', tag: 'depth of field' },
  { label: '逆光 (backlighting)', tag: 'backlighting' },
  { label: '頬染め (blush)', tag: 'blush' },
  { label: '半開き口 (parted lips)', tag: 'parted lips' },
  { label: '色収差 (chromatic aberration)', tag: 'chromatic aberration' },
  { label: '詳細背景 (detailed background)', tag: 'detailed background' },
];

// e621モードON時の定番タグ
export const E621_QUICK_TAGS: QuickTagOption[] = [
  { label: '擬人化・獣人 (anthro)', tag: 'anthro' },
  { label: 'Pony獣人指定 (source_furry)', tag: 'source_furry' },
  { label: '毛並み・体毛 (fur)', tag: 'fur' },
  { label: 'ふさふさ (fluffy)', tag: 'fluffy' },
  { label: '尻尾 (tail)', tag: 'tail' },
  { label: '狼・犬系 (canine)', tag: 'canine' },
  { label: '猫・虎系 (feline)', tag: 'feline' },
  { label: '狐系 (fox)', tag: 'fox' },
  { label: '竜・ドラゴン (dragon)', tag: 'dragon' },
  { label: 'デジタル塗 (digital media (artwork))', tag: 'digital media (artwork)' },
  { label: '詳細背景 (detailed background)', tag: 'detailed background' },
  { label: '柔らかい光 (soft lighting)', tag: 'soft lighting' },
];

// 年代メタタグ（Animagine XL / Illustrious XL等向け）
export const ERA_META_OPTIONS = [
  { label: '指定なし', value: '' },
  { label: '最新絵柄 (newest)', value: 'newest' },
  { label: '近年 (recent)', value: 'recent' },
  { label: '2024年頃 (year 2024)', value: 'year 2024' },
  { label: '2023年頃 (year 2023)', value: 'year 2023' },
  { label: '2010年代 (2010s)', value: '2010s' },
  { label: '2000年代 (2000s)', value: '2000s' },
  { label: '90年代レトロ (1990s, retro artstyle)', value: '1990s, retro artstyle' },
  { label: '80年代レトロ (1980s, retro artstyle)', value: '1980s, retro artstyle' },
];

// 画風メタタグ
export const STYLE_META_OPTIONS = [
  { label: '指定なし', value: '' },
  { label: '公式イラスト風 (official art)', value: 'official art' },
  { label: 'アニメ塗り (anime coloring, cel)', value: 'anime coloring, cel' },
  { label: '厚塗り・ペインタリー (painterly, impasto)', value: 'painterly, impasto' },
  { label: 'フラット塗り (flat color)', value: 'flat color' },
  { label: '線画・スケッチ (sketch, lineart)', value: 'sketch, lineart' },
  { label: '水彩画風 (watercolor (medium))', value: 'watercolor (medium)' },
  { label: '油絵風 (oil painting (medium))', value: 'oil painting (medium)' },
  { label: 'モノクロ・漫画風 (monochrome, greyscale)', value: 'monochrome, greyscale' },
  { label: 'ドット絵 (pixel art)', value: 'pixel art' },
];

function applyUnderscore(tag: string, useUnderscore: boolean): string {
  if (!useUnderscore) return tag;
  if (tag.startsWith('<lora:')) return tag;
  const weightMatch = tag.match(/^\((.+):([0-9.]+)\)$/);
  if (weightMatch) {
    const inner = weightMatch[1].trim().replace(/\s+/g, '_');
    return `(${inner}:${weightMatch[2]})`;
  }
  return tag.trim().replace(/\s+/g, '_');
}

export function normalizeTagDialect(
  rawTokens: string[],
  dialect: TagDialect,
  useUnderscore: boolean
): string[] {
  if (dialect === 'none') return rawTokens;

  const dict = dialect === 'e621' ? PHRASE_TO_E621 : PHRASE_TO_DANBOORU;
  const expanded: string[] = [];

  for (const raw of rawTokens) {
    const trimmed = raw.trim();
    if (!trimmed) continue;

    if (trimmed.startsWith('<lora:') || /^\(.+:[0-9.]+\)$/.test(trimmed)) {
      expanded.push(applyUnderscore(trimmed, useUnderscore));
      continue;
    }

    const subParts = trimmed.split(',').map((s) => s.trim()).filter(Boolean);
    for (const part of subParts) {
      const lower = part.toLowerCase();
      const mapped = dict[lower] ?? lower;
      const mappedParts = mapped.split(',').map((s) => s.trim()).filter(Boolean);
      for (const mp of mappedParts) {
        expanded.push(applyUnderscore(mp, useUnderscore));
      }
    }
  }

  const seen = new Set<string>();
  const unique: string[] = [];
  for (const item of expanded) {
    const key = item.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      unique.push(item);
    }
  }
  return unique;
}