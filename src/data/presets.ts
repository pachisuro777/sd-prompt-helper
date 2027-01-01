import type { ArtStyle, ModelFamily, ModelSpec, TagCategory, TagOption } from '../types/sd';

export const MODEL_SPECS: Record<ModelFamily, ModelSpec> = {
  sdxl: {
    id: 'sdxl',
    name: 'SDXL系 (Juggernaut / Animagine等)',
    uiPreset: 'xl',
    supportsNegative: true,
    supportsWeights: true,
    recommendedSize: {
      square: '1024 × 1024',
      portrait: '896 × 1152',
      landscape: '1152 × 896',
    },
    steps: '25 〜 35',
    cfg: '5.0 〜 7.5',
    sampler: 'DPM++ 2M Karras / Euler a',
    note: 'WebUI Forge左上の UI Preset を「xl」に設定して使用します。',
  },
  pony: {
    id: 'pony',
    name: 'Pony / Illustrious系 (SDXL派生)',
    uiPreset: 'xl',
    supportsNegative: true,
    supportsWeights: true,
    recommendedSize: {
      square: '1024 × 1024',
      portrait: '896 × 1152',
      landscape: '1152 × 896',
    },
    steps: '25 〜 30',
    cfg: '6.0 〜 7.0',
    sampler: 'Euler a / DPM++ 2M Karras',
    note: 'UI Preset は「xl」、Clip skip は 2 推奨。Pony系は score_9 品質タグを使用します（Illustrious系で score タグ不要な場合は品質タグ自動付与をOFFにしてください）。',
  },
  sd15: {
    id: 'sd15',
    name: 'SD 1.5系 (軽量・旧定番モデル)',
    uiPreset: 'sd',
    supportsNegative: true,
    supportsWeights: true,
    recommendedSize: {
      square: '512 × 512',
      portrait: '512 × 768',
      landscape: '768 × 512',
    },
    steps: '20 〜 30',
    cfg: '7.0 〜 8.5',
    sampler: 'DPM++ 2M Karras / Euler a',
    note: '高解像度にする場合は初期生成を512基準にし、Hires. fix を併用してください。',
  },
  flux: {
    id: 'flux',
    name: 'FLUX系 (FLUX.1 dev / schnell等)',
    uiPreset: 'flux',
    supportsNegative: false,
    supportsWeights: false,
    recommendedSize: {
      square: '1024 × 1024',
      portrait: '896 × 1152',
      landscape: '1152 × 896',
    },
    steps: '20 〜 28 (schnellは4)',
    cfg: 'CFG 1.0 / Distilled CFG 3.5',
    sampler: 'Euler (Simple)',
    note: 'CFG=1.0ではNegative Promptが無効になります。重み付け構文も自動で外して出力します。',
  },
};

export const CATEGORY_LABELS: Record<TagCategory, string> = {
  subject: '被写体・人物',
  hair: '髪型・髪色',
  expression: '表情・視線',
  outfit: '服装',
  pose: 'ポーズ・構図',
  background: '背景・場所',
  lighting: '照明・雰囲気',
  camera: 'カメラ・画風補助',
};

export const QUALITY_TAGS: Record<ModelFamily, Record<ArtStyle, string[]>> = {
  sdxl: {
    photoreal: ['masterpiece', 'best quality', 'photorealistic', 'RAW photo', 'highly detailed', 'natural skin texture'],
    anime: ['masterpiece', 'best quality', 'newest', 'highres', 'anime style', 'detailed illustration'],
  },
  pony: {
    photoreal: ['score_9', 'score_8_up', 'score_7_up', 'source_photo', 'photorealistic', 'detailed'],
    anime: ['score_9', 'score_8_up', 'score_7_up', 'score_6_up', 'source_anime', 'highres'],
  },
  sd15: {
    photoreal: ['masterpiece', 'best quality', 'photorealistic', 'RAW photo', '8k uhd', 'realistic'],
    anime: ['masterpiece', 'best quality', 'highly detailed', 'anime illustration'],
  },
  flux: {
    photoreal: ['A realistic candid DSLR photograph of'],
    anime: ['A high-quality modern Japanese anime illustration of'],
  },
};

export const NEGATIVE_PRESETS: Record<ArtStyle, string> = {
  photoreal:
    'worst quality, low quality, lowres, blurry, jpeg artifacts, bad anatomy, bad hands, extra fingers, missing fingers, deformed, text, watermark, signature, illustration, anime, 3d render, cgi',
  anime:
    'worst quality, low quality, lowres, blurry, jpeg artifacts, bad anatomy, bad hands, extra fingers, missing fingers, deformed, text, watermark, signature, photo, realistic, 3d render',
};

export const PONY_NEGATIVE_PREFIX = 'score_6, score_5, score_4, ';

export const COLOR_TARGETS = [
  { id: 'hair', label: '髪色', suffix: 'hair' },
  { id: 'eyes', label: '瞳の色', suffix: 'eyes' },
  { id: 'clothes', label: '服の色', suffix: 'clothes' },
] as const;

export const COLOR_SWATCHES = [
  { id: 'black', label: '黒', en: 'black', hex: '#1e293b' },
  { id: 'white', label: '白', en: 'white', hex: '#f8fafc' },
  { id: 'silver', label: '銀', en: 'silver', hex: '#cbd5e1' },
  { id: 'brown', label: '茶', en: 'brown', hex: '#78350f' },
  { id: 'blonde', label: '金', en: 'blonde', hex: '#facc15' },
  { id: 'crimson', label: '深紅', en: 'crimson', hex: '#dc2626' },
  { id: 'pink', label: '桜ピンク', en: 'pastel pink', hex: '#f9a8d4' },
  { id: 'orange', label: 'オレンジ', en: 'orange', hex: '#fb923c' },
  { id: 'emerald', label: 'エメラルド', en: 'emerald', hex: '#10b981' },
  { id: 'skyblue', label: '水色', en: 'sky blue', hex: '#38bdf8' },
  { id: 'navy', label: '濃紺', en: 'dark blue', hex: '#1d4ed8' },
  { id: 'lavender', label: '紫', en: 'lavender', hex: '#a78bfa' },
] as const;

export const TAG_OPTIONS: TagOption[] = [
  // 被写体
  { id: '1girl_jp', label: '日本人女性（1人）', tag: '1girl, solo, Japanese woman', fluxPhrase: 'a solo Japanese woman', category: 'subject' },
  { id: '1girl_20s', label: '20代女性', tag: 'woman in her 20s', fluxPhrase: 'in her twenties', category: 'subject' },
  { id: '1boy_jp', label: '日本人男性（1人）', tag: '1boy, solo, Japanese man', fluxPhrase: 'a solo Japanese man', category: 'subject' },
  { id: 'landscape_only', label: '風景のみ（人物なし）', tag: 'no humans, scenery', fluxPhrase: 'a scenic view with no people', category: 'subject' },

  // 髪型
  { id: 'hair_long_black', label: '黒髪ロング', tag: 'long black hair', fluxPhrase: 'with long black hair', category: 'hair' },
  { id: 'hair_bob_brown', label: '茶髪ボブ', tag: 'brown bob hair', fluxPhrase: 'with brown bob hair', category: 'hair' },
  { id: 'hair_ponytail', label: 'ポニーテール', tag: 'ponytail', fluxPhrase: 'with her hair tied in a ponytail', category: 'hair' },
  { id: 'hair_short', label: 'ショートカット', tag: 'short hair', fluxPhrase: 'with short hair', category: 'hair' },

  // 表情
  { id: 'exp_soft_smile', label: '自然な微笑み', tag: 'soft natural smile', fluxPhrase: 'having a soft natural smile', category: 'expression' },
  { id: 'exp_calm', label: '落ち着いた表情', tag: 'calm expression', fluxPhrase: 'with a calm expression', category: 'expression' },
  { id: 'exp_look_viewer', label: 'カメラ目線', tag: 'looking at viewer', fluxPhrase: 'looking directly at the camera', category: 'expression' },
  { id: 'exp_look_away', label: '視線を外す', tag: 'looking away', fluxPhrase: 'looking softly away from the camera', category: 'expression' },

  // 服装
  { id: 'outfit_casual', label: 'カジュアル私服', tag: 'modern casual clothes', fluxPhrase: 'wearing modern casual clothes', category: 'outfit' },
  { id: 'outfit_knit', label: 'ニット・セーター', tag: 'knit sweater', fluxPhrase: 'wearing a cozy knit sweater', category: 'outfit' },
  { id: 'outfit_suit', label: 'スーツ・ジャケット', tag: 'business suit, tailored jacket', fluxPhrase: 'wearing a tailored business suit', category: 'outfit' },
  { id: 'outfit_apron', label: 'カフェエプロン', tag: 'cafe apron, white shirt', fluxPhrase: 'wearing a white shirt and a cafe apron', category: 'outfit' },

  // ポーズ・構図
  { id: 'pose_upper', label: 'バストアップ（上半身）', tag: 'upper body', fluxPhrase: 'framed as an upper body shot', category: 'pose' },
  { id: 'pose_full', label: '全身ショット', tag: 'full body, standing', fluxPhrase: 'standing upright in a full-body shot', category: 'pose' },
  { id: 'pose_sitting', label: '椅子に座る', tag: 'sitting', fluxPhrase: 'sitting comfortably', category: 'pose' },

  // 背景
  { id: 'bg_cafe', label: 'おしゃれなカフェ', tag: 'cozy cafe interior, wooden table', fluxPhrase: 'inside a cozy cafe with wooden tables', category: 'background' },
  { id: 'bg_park_sakura', label: '桜のある公園', tag: 'park, cherry blossoms, spring', fluxPhrase: 'in a park with blooming cherry blossoms', category: 'background' },
  { id: 'bg_city_night', label: '夜の街並み・ネオン', tag: 'city street at night, bokeh lights', fluxPhrase: 'on a city street at night with soft bokeh lights', category: 'background' },
  { id: 'bg_studio', label: 'シンプル背景（スタジオ）', tag: 'simple background, soft studio backdrop', fluxPhrase: 'against a clean soft studio backdrop', category: 'background' },

  // 照明
  { id: 'light_natural', label: '自然な昼光', tag: 'soft natural lighting', fluxPhrase: 'illuminated by soft natural daylight', category: 'lighting' },
  { id: 'light_golden', label: '夕暮れ・逆光', tag: 'golden hour, warm sunlight, rim light', fluxPhrase: 'bathed in warm golden hour sunlight', category: 'lighting' },
  { id: 'light_cinematic', label: '映画的ライティング', tag: 'cinematic lighting, volumetric light', fluxPhrase: 'with cinematic lighting and gentle shadows', category: 'lighting' },

  // カメラ・画風
  { id: 'cam_85mm', label: '85mm ポートレートレンズ', tag: '85mm lens, shallow depth of field, bokeh', fluxPhrase: 'shot on an 85mm lens with shallow depth of field', category: 'camera', styles: ['photoreal'] },
  { id: 'cam_35mm', label: '35mm スナップ風', tag: '35mm lens, candid photo', fluxPhrase: 'captured on a 35mm lens in a candid style', category: 'camera', styles: ['photoreal'] },
  { id: 'cam_cel', label: 'セル塗り・くっきり線画', tag: 'cel shading, clean lineart, vibrant colors', fluxPhrase: 'featuring clean lineart, cel shading, and vibrant colors', category: 'camera', styles: ['anime'] },
  { id: 'cam_watercolor', label: '透明水彩タッチ', tag: 'watercolor medium, soft pastel colors', fluxPhrase: 'painted in a soft watercolor style with pastel tones', category: 'camera', styles: ['anime'] },
];