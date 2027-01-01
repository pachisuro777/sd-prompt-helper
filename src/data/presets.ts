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
  expression: '表情・視線',
  pose: 'ポーズ・構図',
  background: '背景・場所',
  lighting: '照明・エフェクト',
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
  // ================= 表情・視線 (expression) =================
  // 感情 (exclusiveGroup: 'emotion')
  { id: 'exp_soft_smile', label: '自然な微笑み', tag: 'soft natural smile', fluxPhrase: 'having a soft natural smile', category: 'expression', exclusiveGroup: 'emotion' },
  { id: 'exp_bright_smile', label: '明るい笑顔', tag: 'bright happy smile, open mouth', fluxPhrase: 'smiling brightly with joy', category: 'expression', exclusiveGroup: 'emotion' },
  { id: 'exp_laughing', label: '大笑い・楽しそう', tag: 'laughing', fluxPhrase: 'laughing joyfully', category: 'expression', exclusiveGroup: 'emotion' },
  { id: 'exp_calm', label: '落ち着いた表情', tag: 'calm expression', fluxPhrase: 'with a calm composed expression', category: 'expression', exclusiveGroup: 'emotion' },
  { id: 'exp_serious', label: '真剣・クール', tag: 'serious expression, intense gaze', fluxPhrase: 'with a serious expression and intense gaze', category: 'expression', exclusiveGroup: 'emotion' },
  { id: 'exp_angry', label: '怒り・睨み', tag: 'angry expression, furrowed brows', fluxPhrase: 'with an angry expression and furrowed brows', category: 'expression', exclusiveGroup: 'emotion' },
  { id: 'exp_sad', label: '悲しい・切ない', tag: 'sad expression', fluxPhrase: 'with a sad, downcast expression', category: 'expression', exclusiveGroup: 'emotion' },
  { id: 'exp_melancholy', label: '物憂げ', tag: 'melancholic expression, wistful', fluxPhrase: 'with a wistful, melancholic expression', category: 'expression', exclusiveGroup: 'emotion' },
  { id: 'exp_shy', label: '照れ・はにかみ', tag: 'shy expression, slight blush', fluxPhrase: 'looking slightly shy with a gentle blush', category: 'expression', exclusiveGroup: 'emotion' },
  { id: 'exp_smirk', label: '不敵な笑み', tag: 'confident smirk', fluxPhrase: 'wearing a confident smirk', category: 'expression', exclusiveGroup: 'emotion' },
  { id: 'exp_surprised', label: '驚き', tag: 'surprised expression, wide eyes', fluxPhrase: 'looking surprised with wide eyes', category: 'expression', exclusiveGroup: 'emotion' },
  // 視線・目元 (exclusiveGroup: 'gaze')
  { id: 'exp_look_viewer', label: 'カメラ目線', tag: 'looking at viewer', fluxPhrase: 'looking directly at the camera', category: 'expression', exclusiveGroup: 'gaze' },
  { id: 'exp_look_away', label: '視線を外す', tag: 'looking away', fluxPhrase: 'looking softly away from the camera', category: 'expression', exclusiveGroup: 'gaze' },
  { id: 'exp_look_up', label: '上を見上げる', tag: 'looking up', fluxPhrase: 'looking upward', category: 'expression', exclusiveGroup: 'gaze' },
  { id: 'exp_look_down', label: '下を見る・伏し目', tag: 'looking down', fluxPhrase: 'looking downward', category: 'expression', exclusiveGroup: 'gaze' },
  { id: 'exp_look_back', label: '振り返り視線', tag: 'looking back over shoulder', fluxPhrase: 'looking back over their shoulder', category: 'expression', exclusiveGroup: 'gaze' },
  { id: 'exp_closed_eyes', label: '目を閉じる', tag: 'closed eyes, peaceful expression', fluxPhrase: 'with eyes gently closed in a peaceful expression', category: 'expression', exclusiveGroup: 'gaze' },
  { id: 'exp_wink', label: 'ウインク', tag: 'wink, one eye closed', fluxPhrase: 'giving a playful wink', category: 'expression', exclusiveGroup: 'gaze' },

  // ================= ポーズ・構図 (pose) =================
  // 距離感・ショット (exclusiveGroup: 'framing')
  { id: 'pose_portrait', label: '顔アップ（クローズアップ）', tag: 'close-up portrait, head and shoulders', fluxPhrase: 'framed as a close-up portrait of the face and shoulders', category: 'pose', exclusiveGroup: 'framing' },
  { id: 'pose_upper', label: 'バストアップ（上半身）', tag: 'upper body', fluxPhrase: 'framed as an upper body shot', category: 'pose', exclusiveGroup: 'framing' },
  { id: 'pose_cowboy', label: '膝上ショット（ニーアップ）', tag: 'cowboy shot', fluxPhrase: 'framed from the thighs up', category: 'pose', exclusiveGroup: 'framing' },
  { id: 'pose_full', label: '全身ショット', tag: 'full body, standing', fluxPhrase: 'standing upright in a full-body shot', category: 'pose', exclusiveGroup: 'framing' },
  { id: 'pose_group', label: 'グループショット（複数人）', tag: 'group shot', fluxPhrase: 'framed as a group shot', category: 'pose', exclusiveGroup: 'framing' },
  // 基本姿勢・動作 (exclusiveGroup: 'posture')
  { id: 'pose_sitting', label: '椅子に座る', tag: 'sitting', fluxPhrase: 'sitting comfortably', category: 'pose', exclusiveGroup: 'posture' },
  { id: 'pose_lying', label: '横たわる・寝そべる', tag: 'lying down', fluxPhrase: 'lying down comfortably', category: 'pose', exclusiveGroup: 'posture' },
  { id: 'pose_walking', label: '歩く・街歩き', tag: 'walking, candid motion', fluxPhrase: 'captured mid-stride while walking', category: 'pose', exclusiveGroup: 'posture' },
  { id: 'pose_running', label: '走る', tag: 'running, dynamic motion', fluxPhrase: 'captured mid-run with dynamic motion', category: 'pose', exclusiveGroup: 'posture' },
  { id: 'pose_jumping', label: 'ジャンプする', tag: 'jumping in mid-air', fluxPhrase: 'jumping energetically in mid-air', category: 'pose', exclusiveGroup: 'posture' },
  { id: 'pose_dancing', label: '踊る・ダンス', tag: 'dancing, graceful movement', fluxPhrase: 'dancing with graceful movement', category: 'pose', exclusiveGroup: 'posture' },
  { id: 'pose_leaning', label: '壁・手すりに寄りかかる', tag: 'leaning against wall', fluxPhrase: 'casually leaning against a wall', category: 'pose', exclusiveGroup: 'posture' },
  // 補助ジェスチャー（複数可）
  { id: 'pose_arms_crossed', label: '腕を組む', tag: 'arms crossed', fluxPhrase: 'with arms crossed', category: 'pose' },
  { id: 'pose_hand_on_hip', label: '腰に手を当てる', tag: 'hand on hip', fluxPhrase: 'with one hand on their hip', category: 'pose' },
  { id: 'pose_waving', label: '手を振る', tag: 'waving hand', fluxPhrase: 'waving a hand warmly', category: 'pose' },
  { id: 'pose_action', label: 'ダイナミックな動き', tag: 'dynamic pose, action pose, motion blur', fluxPhrase: 'captured in a dynamic action pose', category: 'pose' },
  // 視点・アングル・向き (exclusiveGroup: 'angle')
  { id: 'pose_profile', label: '横顔（サイドビュー）', tag: 'profile, from side', fluxPhrase: 'viewed in side profile', category: 'pose', exclusiveGroup: 'angle' },
  { id: 'pose_from_behind', label: '後ろ姿', tag: 'from behind, back view', fluxPhrase: 'viewed from behind', category: 'pose', exclusiveGroup: 'angle' },
  { id: 'pose_from_below', label: '煽り構図（下から）', tag: 'from below, low angle shot', fluxPhrase: 'shot from a low angle looking upward', category: 'pose', exclusiveGroup: 'angle' },
  { id: 'pose_from_above', label: '俯瞰構図（上から）', tag: 'from above, high angle shot', fluxPhrase: 'shot from a high angle looking down', category: 'pose', exclusiveGroup: 'angle' },
  { id: 'pose_dutch_angle', label: '斜め構図（ダッチアングル）', tag: 'dutch angle, tilted frame', fluxPhrase: 'composed with a dynamic tilted Dutch angle', category: 'pose', exclusiveGroup: 'angle' },
  { id: 'pose_symmetrical', label: 'シンメトリー（左右対称）', tag: 'symmetrical composition, centered', fluxPhrase: 'arranged in a centered symmetrical composition', category: 'pose', exclusiveGroup: 'angle' },

  // ================= 背景・場所 (background) =================
  { id: 'landscape_only', label: '風景のみ（人物なし）', tag: 'no humans, scenery', fluxPhrase: 'a scenic view with no people', category: 'background' },
  { id: 'bg_studio', label: 'シンプル背景（スタジオ）', tag: 'simple background, soft studio backdrop', fluxPhrase: 'against a clean soft studio backdrop', category: 'background', exclusiveGroup: 'location' },
  { id: 'bg_cafe', label: 'おしゃれなカフェ', tag: 'cozy cafe interior, wooden table', fluxPhrase: 'inside a cozy cafe with wooden tables', category: 'background', exclusiveGroup: 'location' },
  { id: 'bg_room', label: '自然光の入る室内', tag: 'cozy modern room, sunlight through window', fluxPhrase: 'inside a cozy sunlit room near a window', category: 'background', exclusiveGroup: 'location' },
  { id: 'bg_library', label: '図書館・書斎', tag: 'grand library interior, bookshelves', fluxPhrase: 'in a quiet library surrounded by tall bookshelves', category: 'background', exclusiveGroup: 'location' },
  { id: 'bg_park_sakura', label: '桜のある公園', tag: 'park, cherry blossoms, spring', fluxPhrase: 'in a park with blooming cherry blossoms', category: 'background', exclusiveGroup: 'location' },
  { id: 'bg_street_day', label: '昼の街並み・商店街', tag: 'Japanese city street, daytime, clear sky', fluxPhrase: 'on a lively Japanese city street during the day', category: 'background', exclusiveGroup: 'location' },
  { id: 'bg_city_night', label: '夜の街並み・ネオン', tag: 'city street at night, bokeh lights', fluxPhrase: 'on a city street at night with soft bokeh lights', category: 'background', exclusiveGroup: 'location' },
  { id: 'bg_shrine', label: '神社・鳥居（和風）', tag: 'traditional Japanese shrine, torii gate, trees', fluxPhrase: 'at a traditional Japanese shrine with a red torii gate', category: 'background', exclusiveGroup: 'location' },
  { id: 'bg_beach', label: '海辺・ビーチ', tag: 'sandy beach, ocean waves, horizon', fluxPhrase: 'on a scenic sandy beach overlooking the ocean', category: 'background', exclusiveGroup: 'location' },
  { id: 'bg_forest', label: '緑の森・木漏れ日', tag: 'lush green forest, dappled sunlight', fluxPhrase: 'in a lush green forest with sunlight filtering through the leaves', category: 'background', exclusiveGroup: 'location' },
  { id: 'bg_nature', label: '自然の風景（草原・野原）', tag: 'nature background, scenic meadow', fluxPhrase: 'surrounded by a scenic natural meadow', category: 'background', exclusiveGroup: 'location' },
  { id: 'bg_mountains', label: '山・山岳風景', tag: 'mountains, scenic peaks', fluxPhrase: 'with majestic mountains in the background', category: 'background', exclusiveGroup: 'location' },
  { id: 'bg_fantasy_town', label: '中世ファンタジーの街', tag: 'medieval European fantasy town, cobblestone street', fluxPhrase: 'on a cobblestone street in a medieval fantasy town', category: 'background', exclusiveGroup: 'location' },
  { id: 'bg_cyberpunk', label: 'サイバーパンク都市', tag: 'futuristic cyberpunk city, neon signs, rain', fluxPhrase: 'in a rain-slicked futuristic cyberpunk city illuminated by neon signs', category: 'background', exclusiveGroup: 'location' },

  // ================= 照明・エフェクト (lighting) =================
  // 主光源・時間帯 (exclusiveGroup: 'lighting_main')
  { id: 'light_natural', label: '自然な昼光', tag: 'soft natural lighting', fluxPhrase: 'illuminated by soft natural daylight', category: 'lighting', exclusiveGroup: 'lighting_main' },
  { id: 'light_golden', label: '夕暮れ・ゴールデンアワー', tag: 'golden hour, warm sunlight, rim light', fluxPhrase: 'bathed in warm golden hour sunlight with rim lighting', category: 'lighting', exclusiveGroup: 'lighting_main' },
  { id: 'light_blue_hour', label: '薄明・ブルーアワー', tag: 'blue hour, twilight sky, cool ambient light', fluxPhrase: 'under the cool twilight glow of blue hour', category: 'lighting', exclusiveGroup: 'lighting_main' },
  { id: 'light_moonlight', label: '月光・月明かり', tag: 'moonlight, night sky, soft silver glow', fluxPhrase: 'bathed in soft silver moonlight at night', category: 'lighting', exclusiveGroup: 'lighting_main' },
  { id: 'light_starry', label: '星空・夜空', tag: 'starry sky, milky way, night ambiance', fluxPhrase: 'under a vast starry night sky', category: 'lighting', exclusiveGroup: 'lighting_main' },
  { id: 'light_studio', label: 'スタジオ照明', tag: 'studio lighting, softbox light', fluxPhrase: 'lit by clean professional studio lighting', category: 'lighting', exclusiveGroup: 'lighting_main' },
  { id: 'light_candle', label: 'ろうそくの光・暖色', tag: 'candlelight, warm flickering glow', fluxPhrase: 'illuminated by warm flickering candlelight', category: 'lighting', exclusiveGroup: 'lighting_main' },
  { id: 'light_neon', label: 'ネオン・夜景光', tag: 'neon lighting, colorful reflections, night ambiance', fluxPhrase: 'lit by vibrant neon lights and colorful night reflections', category: 'lighting', exclusiveGroup: 'lighting_main' },
  { id: 'light_soft_overcast', label: '曇り空・柔らか拡散光', tag: 'overcast sky, soft diffused light, low contrast', fluxPhrase: 'under soft diffused light from an overcast sky', category: 'lighting', exclusiveGroup: 'lighting_main' },
  // 演出光・気象・エフェクト（複数併用可）
  { id: 'light_cinematic', label: '映画的ライティング', tag: 'cinematic lighting, volumetric light', fluxPhrase: 'with cinematic lighting and gentle volumetric rays', category: 'lighting' },
  { id: 'light_backlight', label: '強い逆光・レンズフレア', tag: 'strong backlighting, lens flare, glowing edges', fluxPhrase: 'with strong backlighting and subtle lens flare', category: 'lighting' },
  { id: 'light_dramatic', label: 'ドラマチック陰影（明暗強）', tag: 'dramatic lighting, chiaroscuro, deep shadows', fluxPhrase: 'with dramatic high-contrast lighting and deep shadows', category: 'lighting' },
  { id: 'fx_wind', label: '風になびく髪・服', tag: 'wind, floating hair, flowing clothes', fluxPhrase: 'with wind gently blowing through their hair and clothes', category: 'lighting' },
  { id: 'fx_petals', label: '桜吹雪・花びら', tag: 'falling cherry blossom petals', fluxPhrase: 'surrounded by drifting cherry blossom petals', category: 'lighting' },
  { id: 'light_rain', label: '雨・濡れた質感', tag: 'rain, wet surfaces, atmospheric mist', fluxPhrase: 'in gentle rain with glistening wet surfaces', category: 'lighting' },
  { id: 'light_snow', label: '雪・冬の澄んだ空気', tag: 'falling snow, winter atmosphere, crisp light', fluxPhrase: 'amid gently falling snow in crisp winter air', category: 'lighting' },
  { id: 'fx_fog', label: '霧・幻想的な靄', tag: 'misty fog, atmospheric haze', fluxPhrase: 'enveloped in atmospheric mist and fog', category: 'lighting' },
  { id: 'fx_magic', label: '魔法粒子・光の粒', tag: 'glowing magic particles, floating sparkles', fluxPhrase: 'surrounded by glowing magical light particles', category: 'lighting' },
  { id: 'fx_sparks', label: '炎・舞う火花', tag: 'flying sparks, embers, glowing fire', fluxPhrase: 'with glowing embers and sparks drifting through the air', category: 'lighting' },
  { id: 'fx_water_splash', label: '水しぶき', tag: 'water splash, glistening droplets', fluxPhrase: 'with dynamic glistening water droplets splashing', category: 'lighting' },

  // ================= カメラ・画風補助 (camera) =================
  { id: 'cam_85mm', label: '85mm ポートレートレンズ', tag: '85mm lens, shallow depth of field, bokeh', fluxPhrase: 'shot on an 85mm lens with shallow depth of field and creamy bokeh', category: 'camera', styles: ['photoreal'], exclusiveGroup: 'lens' },
  { id: 'cam_50mm', label: '50mm 標準単焦点', tag: '50mm lens, natural perspective, sharp focus', fluxPhrase: 'captured on a 50mm prime lens with natural perspective', category: 'camera', styles: ['photoreal'], exclusiveGroup: 'lens' },
  { id: 'cam_35mm', label: '35mm スナップ風', tag: '35mm lens, candid photo', fluxPhrase: 'captured on a 35mm lens in a candid documentary style', category: 'camera', styles: ['photoreal'], exclusiveGroup: 'lens' },
  { id: 'cam_wide', label: '広角レンズ（ダイナミック）', tag: '24mm wide-angle lens, expansive background', fluxPhrase: 'shot on a 24mm wide-angle lens emphasizing the environment', category: 'camera', styles: ['photoreal'], exclusiveGroup: 'lens' },
  { id: 'cam_fisheye', label: '魚眼レンズ（パース強調）', tag: 'fisheye lens, dramatic perspective distortion', fluxPhrase: 'captured with a dramatic fisheye lens perspective', category: 'camera', exclusiveGroup: 'lens' },
  { id: 'cam_film', label: 'フィルム写真風（粒子感）', tag: '35mm film photography, subtle film grain, analog colors', fluxPhrase: 'shot on 35mm analog film with subtle grain and warm film tones', category: 'camera', styles: ['photoreal'] },
  { id: 'cam_cel', label: 'セル塗り・くっきり線画', tag: 'cel shading, clean lineart, vibrant colors', fluxPhrase: 'featuring clean lineart, cel shading, and vibrant colors', category: 'camera', styles: ['anime'], exclusiveGroup: 'anime_style' },
  { id: 'cam_painterly', label: '厚塗り・ブラシタッチ', tag: 'painterly style, rich brushstrokes, soft blending', fluxPhrase: 'rendered in a painterly digital art style with expressive brushstrokes', category: 'camera', styles: ['anime'], exclusiveGroup: 'anime_style' },
  { id: 'cam_watercolor', label: '透明水彩タッチ', tag: 'watercolor medium, soft pastel colors', fluxPhrase: 'painted in a soft watercolor style with delicate pastel tones', category: 'camera', styles: ['anime'], exclusiveGroup: 'anime_style' },
  { id: 'cam_key_visual', label: 'アニメ劇場版・キービジュアル風', tag: 'anime key visual, cinematic composition, intricate details', fluxPhrase: 'composed like a high-budget anime film key visual with intricate details', category: 'camera', styles: ['anime'] },
  { id: 'cam_lineart', label: '繊細な線画・淡彩', tag: 'delicate lineart, soft muted colors, ethereal aesthetic', fluxPhrase: 'drawn with delicate lineart and soft muted colors', category: 'camera', styles: ['anime'], exclusiveGroup: 'anime_style' },
];