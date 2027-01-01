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

export interface DanbooruQuickTag {
  label: string;
  tag: string;
}

// DanbooruモードON時に表示する定番の構図・演出・画質タグ
export const DANBOORU_QUICK_TAGS: DanbooruQuickTag[] = [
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

function applyUnderscore(tag: string, useUnderscore: boolean): string {
  if (!useUnderscore) return tag;
  // LoRA構文は変更しない
  if (tag.startsWith('<lora:')) return tag;
  // 重み構文 (text:1.2) の中身だけ変換
  const weightMatch = tag.match(/^\((.+):([0-9.]+)\)$/);
  if (weightMatch) {
    const inner = weightMatch[1].trim().replace(/\s+/g, '_');
    return `(${inner}:${weightMatch[2]})`;
  }
  return tag.trim().replace(/\s+/g, '_');
}

export function normalizeToDanbooru(rawTokens: string[], useUnderscore: boolean): string[] {
  const expanded: string[] = [];

  for (const raw of rawTokens) {
    const trimmed = raw.trim();
    if (!trimmed) continue;

    // LoRA構文や重み構文はそのまま保持
    if (trimmed.startsWith('<lora:') || /^\(.+:[0-9.]+\)$/.test(trimmed)) {
      expanded.push(applyUnderscore(trimmed, useUnderscore));
      continue;
    }

    // カンマ区切りを展開して辞書照合
    const subParts = trimmed.split(',').map((s) => s.trim()).filter(Boolean);
    for (const part of subParts) {
      const lower = part.toLowerCase();
      const mapped = PHRASE_TO_DANBOORU[lower] ?? lower;
      const mappedParts = mapped.split(',').map((s) => s.trim()).filter(Boolean);
      for (const mp of mappedParts) {
        expanded.push(applyUnderscore(mp, useUnderscore));
      }
    }
  }

  // 重複排除（先頭優先を維持）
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