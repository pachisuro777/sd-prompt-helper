const SHARED_LIBRARY_KEY = 'shared_prompt_library_v1';
const SHARED_CATEGORIES_KEY = 'shared_prompt_categories_v1';

const DEFAULT_CATEGORIES: string[] = [
  '実写人物',
  'アニメキャラ',
  '背景・風景',
  '衣装・ポーズ',
  '動画シーン',
  'BGM・楽曲',
  'その他',
];

export interface SharedPromptItem {
  id: string;
  title: string;
  tool: 'sd' | 'image' | 'video' | 'music' | 'other';
  category: string;
  positive: string;
  negative: string;
  memo: string;
  favorite: boolean;
  createdAt: string;
  updatedAt: string;
}

export function loadSharedCategories(): string[] {
  try {
    const raw = localStorage.getItem(SHARED_CATEGORIES_KEY);
    if (!raw) return [...DEFAULT_CATEGORIES];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [...DEFAULT_CATEGORIES];
    const valid = parsed
      .filter((v): v is string => typeof v === 'string' && v.trim().length > 0)
      .map((v) => v.trim());
    return valid.length > 0 ? Array.from(new Set(valid)) : [...DEFAULT_CATEGORIES];
  } catch {
    return [...DEFAULT_CATEGORIES];
  }
}

export function saveToSharedLibrary(params: {
  title: string;
  tool: 'sd' | 'image' | 'video' | 'music' | 'other';
  category: string;
  positive: string;
  negative?: string;
  memo?: string;
}): SharedPromptItem {
  const now = new Date().toLocaleString('ja-JP', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });

  const newItem: SharedPromptItem = {
    id: `pl_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    title: params.title.trim(),
    tool: params.tool,
    category: params.category.trim() || 'その他',
    positive: params.positive.trim(),
    negative: (params.negative ?? '').trim(),
    memo: (params.memo ?? '').trim(),
    favorite: false,
    createdAt: now,
    updatedAt: now,
  };

  let existing: SharedPromptItem[] = [];
  try {
    const raw = localStorage.getItem(SHARED_LIBRARY_KEY);
    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        existing = parsed as SharedPromptItem[];
      }
    }
  } catch {
    existing = [];
  }

  localStorage.setItem(SHARED_LIBRARY_KEY, JSON.stringify([newItem, ...existing]));
  return newItem;
}