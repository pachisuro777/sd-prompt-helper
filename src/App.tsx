import { useEffect, useMemo, useRef, useState } from 'react';
import CharacterBuilder from './components/CharacterBuilder';
import HelpModal from './components/HelpModal';
import PngInfoReader from './components/PngInfoReader';
import {
  CATEGORY_LABELS,
  COLOR_SWATCHES,
  COLOR_TARGETS,
  MODEL_SPECS,
  TAG_OPTIONS,
} from './data/presets';
import { SAMPLE_PRESETS } from './data/samples';
import type {
  ArtStyle,
  CharacterSpec,
  HistoryItem,
  LoraEntry,
  ModelFamily,
  PromptConfig,
  SavedCharacter,
  SavedPreset,
  SelectedTag,
  TagCategory,
  TagDialect,
} from './types/sd';
import { buildCharacterPrompt, DEFAULT_CHARACTER } from './utils/characterPromptBuilder';
import {
  DANBOORU_QUICK_TAGS,
  E621_QUICK_TAGS,
  ERA_META_OPTIONS,
  STYLE_META_OPTIONS,
} from './utils/danbooruConverter';
import { buildNegativePrompt, buildPositivePrompt } from './utils/promptBuilder';
import { loadSharedCategories, saveToSharedLibrary } from './utils/sharedLibrary';
import { estimateTokens } from './utils/tokenEstimator';
import './App.css';

const HISTORY_KEY = 'sd_prompt_helper_history_v1';
const PRESETS_KEY = 'sd_prompt_helper_presets_v1';
const CHARACTERS_KEY = 'sd_prompt_helper_characters_v1';

const CATEGORIES: TagCategory[] = [
  'expression',
  'pose',
  'background',
  'lighting',
  'camera',
];

function loadStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function isValidPreset(item: unknown): item is SavedPreset {
  if (!item || typeof item !== 'object') return false;
  const obj = item as Record<string, unknown>;
  const validModel =
    obj.model === 'sdxl' ||
    obj.model === 'pony' ||
    obj.model === 'sd15' ||
    obj.model === 'flux';
  const validStyle = obj.style === 'photoreal' || obj.style === 'anime';
  return (
    typeof obj.name === 'string' &&
    obj.name.trim().length > 0 &&
    validModel &&
    validStyle &&
    Array.isArray(obj.selectedTags)
  );
}

export default function App() {
  const [model, setModel] = useState<ModelFamily>('sdxl');
  const [style, setStyle] = useState<ArtStyle>('photoreal');
  const [useQualityTags, setUseQualityTags] = useState(true);
  const [useNegativePreset, setUseNegativePreset] = useState(true);
  const [tagDialect, setTagDialect] = useState<TagDialect>('none');
  const [danbooruUnderscore, setDanbooruUnderscore] = useState(false);
  const [eraMetaTag, setEraMetaTag] = useState('');
  const [styleMetaTag, setStyleMetaTag] = useState('');
  const [selectedTags, setSelectedTags] = useState<SelectedTag[]>([]);
  const [customPositive, setCustomPositive] = useState('');
  const [customNegative, setCustomNegative] = useState('');

  // セクション開閉状態（UI統一）
  const [isSceneTagsOpen, setIsSceneTagsOpen] = useState(true);
  const [isToolsOpen, setIsToolsOpen] = useState(true);

  // LoRA & カラーパレット
  const [loras, setLoras] = useState<LoraEntry[]>([]);
  const [loraNameInput, setLoraNameInput] = useState('');
  const [loraTriggerInput, setLoraTriggerInput] = useState('');
  const [colorTarget, setColorTarget] = useState<(typeof COLOR_TARGETS)[number]['id']>('hair');

  // CharacterBuilder（常時反映・全項目未選択）
  const [characterSpec, setCharacterSpec] = useState<CharacterSpec>(DEFAULT_CHARACTER);
  const [savedCharacters, setSavedCharacters] = useState<SavedCharacter[]>(() =>
    loadStorage<SavedCharacter[]>(CHARACTERS_KEY, [])
  );

  // 手動編集モード
  const [isManualEdit, setIsManualEdit] = useState(false);
  const [manualPositive, setManualPositive] = useState('');
  const [manualNegative, setManualNegative] = useState('');

  // 共通プロンプト集への保存用
  const [sharedCategories, setSharedCategories] = useState<string[]>(() =>
    loadSharedCategories()
  );
  const [libraryTitle, setLibraryTitle] = useState('');
  const [libraryCategory, setLibraryCategory] = useState<string>(
    () => loadSharedCategories()[0] ?? '実写人物'
  );

  // マイプリセット・履歴・モーダル
  const [savedPresets, setSavedPresets] = useState<SavedPreset[]>(() =>
    loadStorage<SavedPreset[]>(PRESETS_KEY, [])
  );
  const [presetName, setPresetName] = useState('');
  const [history, setHistory] = useState<HistoryItem[]>(() =>
    loadStorage<HistoryItem[]>(HISTORY_KEY, [])
  );
  const [copyMessage, setCopyMessage] = useState('');
  const [isHelpOpen, setIsHelpOpen] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const spec = MODEL_SPECS[model];
  const tagMap = useMemo(() => new Map(TAG_OPTIONS.map((t) => [t.id, t])), []);

  useEffect(() => {
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
    } catch {
      // ignore storage quota errors
    }
  }, [history]);

  useEffect(() => {
    try {
      localStorage.setItem(PRESETS_KEY, JSON.stringify(savedPresets));
    } catch {
      // ignore storage quota errors
    }
  }, [savedPresets]);

  useEffect(() => {
    try {
      localStorage.setItem(CHARACTERS_KEY, JSON.stringify(savedCharacters));
    } catch {
      // ignore storage quota errors
    }
  }, [savedCharacters]);

  // 他タブ（共通プロンプト集）でカテゴリが追加・変更された場合に同期
  useEffect(() => {
    const syncCategories = () => {
      const latest = loadSharedCategories();
      setSharedCategories(latest);
      setLibraryCategory((prev) => (latest.includes(prev) ? prev : latest[0] ?? 'その他'));
    };
    window.addEventListener('storage', syncCategories);
    window.addEventListener('focus', syncCategories);
    return () => {
      window.removeEventListener('storage', syncCategories);
      window.removeEventListener('focus', syncCategories);
    };
  }, []);

  const showToast = (msg: string) => {
    setCopyMessage(msg);
    setTimeout(() => setCopyMessage(''), 2400);
  };

  const openTranslate = (service: 'google' | 'deepl', text: string) => {
    const q = encodeURIComponent(text.trim());
    const url =
      service === 'google'
        ? `https://translate.google.co.jp/?sl=ja&tl=en&text=${q}&op=translate`
        : `https://www.deepl.com/ja/translator#ja/en/${q}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const characterPrompt = useMemo(
    () => buildCharacterPrompt(characterSpec, model),
    [characterSpec, model]
  );

  // 廃止された旧タグIDがプリセットに残っていても安全に除外
  const validSelectedTags = useMemo(
    () => selectedTags.filter((t) => tagMap.has(t.id)),
    [selectedTags, tagMap]
  );

  const autoPositive = useMemo(
    () =>
      buildPositivePrompt({
        model,
        style,
        useQualityTags,
        tagDialect,
        danbooruUnderscore,
        eraMetaTag,
        styleMetaTag,
        characterPrompt,
        selectedTags: validSelectedTags,
        customPositive,
        loras,
      }),
    [
      model,
      style,
      useQualityTags,
      tagDialect,
      danbooruUnderscore,
      eraMetaTag,
      styleMetaTag,
      characterPrompt,
      validSelectedTags,
      customPositive,
      loras,
    ]
  );

  const autoNegative = useMemo(
    () =>
      buildNegativePrompt({
        model,
        style,
        useNegativePreset,
        customNegative,
      }),
    [model, style, useNegativePreset, customNegative]
  );

  const activePositive = isManualEdit ? manualPositive : autoPositive;
  const activeNegative = spec.supportsNegative
    ? isManualEdit
      ? manualNegative
      : autoNegative
    : '';

  const positiveTokens = useMemo(() => estimateTokens(activePositive), [activePositive]);
  const negativeTokens = useMemo(() => estimateTokens(activeNegative), [activeNegative]);

  const handleApplyPngInfo = (positive: string, negative: string) => {
    setManualPositive(positive);
    setManualNegative(negative);
    setIsManualEdit(true);
    showToast('PNG Info を手動編集欄へ反映しました');
  };

  const handleSaveToSharedLibrary = () => {
    if (!activePositive.trim()) {
      showToast('保存する Positive Prompt が空です');
      return;
    }
    const trimmedTitle = libraryTitle.trim();
    if (!trimmedTitle) {
      showToast('プロンプト集に登録する名前を入力してください');
      return;
    }
    try {
      saveToSharedLibrary({
        title: trimmedTitle,
        tool: 'sd',
        category: libraryCategory,
        positive: activePositive,
        negative: activeNegative,
        memo: `${spec.name} / ${style === 'photoreal' ? '実写・写真風' : 'イラスト・アニメ'}`,
      });
      setLibraryTitle('');
      showToast(`「${trimmedTitle}」を共通プロンプト集へ保存しました`);
    } catch {
      showToast('共通プロンプト集への保存に失敗しました');
    }
  };

  const applyConfig = (cfg: PromptConfig, label: string) => {
    const nextDialect: TagDialect =
      cfg.tagDialect ?? (cfg.useDanbooruMode ? 'danbooru' : 'none');
    setModel(cfg.model);
    setStyle(cfg.style);
    setUseQualityTags(cfg.useQualityTags);
    setUseNegativePreset(cfg.useNegativePreset);
    setTagDialect(nextDialect);
    setDanbooruUnderscore(Boolean(cfg.danbooruUnderscore));
    setEraMetaTag(cfg.eraMetaTag ?? '');
    setStyleMetaTag(cfg.styleMetaTag ?? '');
    if (cfg.useCharacterBuilder === false || !cfg.characterSpec) {
      setCharacterSpec(DEFAULT_CHARACTER);
    } else {
      setCharacterSpec({ ...DEFAULT_CHARACTER, ...cfg.characterSpec });
    }
    setSelectedTags(cfg.selectedTags.filter((t) => tagMap.has(t.id)));
    setCustomPositive(cfg.customPositive ?? '');
    setCustomNegative(cfg.customNegative ?? '');
    setLoras(Array.isArray(cfg.loras) ? cfg.loras : []);
    setIsManualEdit(false);
    showToast(`「${label}」を読み込みました`);
  };

  const toggleManualEdit = (enabled: boolean) => {
    if (enabled) {
      setManualPositive(autoPositive);
      setManualNegative(autoNegative);
    }
    setIsManualEdit(enabled);
  };

  const toggleTag = (id: string) => {
    setSelectedTags((prev) => {
      if (prev.some((t) => t.id === id)) {
        return prev.filter((t) => t.id !== id);
      }
      const target = tagMap.get(id);
      const filtered = target?.exclusiveGroup
        ? prev.filter((t) => tagMap.get(t.id)?.exclusiveGroup !== target.exclusiveGroup)
        : prev;
      return [...filtered, { id, weight: 1.0 }];
    });
  };

  const updateWeight = (id: string, delta: number) => {
    setSelectedTags((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        const next = Math.min(1.5, Math.max(0.7, Number((t.weight + delta).toFixed(1))));
        return { ...t, weight: next };
      })
    );
  };

  const moveTag = (index: number, direction: -1 | 1) => {
    setSelectedTags((prev) => {
      const targetIndex = index + direction;
      if (targetIndex < 0 || targetIndex >= prev.length) return prev;
      const next = [...prev];
      const [moved] = next.splice(index, 1);
      next.splice(targetIndex, 0, moved);
      return next;
    });
  };

  const insertColorTag = (enColor: string) => {
    const target = COLOR_TARGETS.find((t) => t.id === colorTarget);
    if (!target) return;
    const tag = `${enColor} ${target.suffix}`;
    setCustomPositive((prev) => {
      const trimmed = prev.trim();
      if (!trimmed) return tag;
      return trimmed.endsWith(',') ? `${trimmed} ${tag}` : `${trimmed}, ${tag}`;
    });
    showToast(`「${tag}」を追記しました`);
  };

  const handleAddLora = () => {
    const name = loraNameInput.trim();
    if (!name) {
      showToast('LoRAのファイル名（拡張子なし）を入力してください');
      return;
    }
    const entry: LoraEntry = {
      id: `lora_${Date.now()}`,
      name,
      weight: 0.8,
      trigger: loraTriggerInput.trim() || undefined,
      enabled: true,
    };
    setLoras((prev) => [...prev, entry]);
    setLoraNameInput('');
    setLoraTriggerInput('');
  };

  const updateLoraWeight = (id: string, weight: number) => {
    setLoras((prev) => prev.map((l) => (l.id === id ? { ...l, weight } : l)));
  };

  const toggleLoraEnabled = (id: string) => {
    setLoras((prev) => prev.map((l) => (l.id === id ? { ...l, enabled: !l.enabled } : l)));
  };

  const removeLora = (id: string) => {
    setLoras((prev) => prev.filter((l) => l.id !== id));
  };

  const handleResetCharacter = () => {
    setCharacterSpec(DEFAULT_CHARACTER);
    showToast('キャラクター設定をリセットしました');
  };

  const handleSaveCharacter = (name: string) => {
    const now = new Date().toLocaleString('ja-JP', {
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
    const entry: SavedCharacter = {
      id: `char_${Date.now()}`,
      name,
      spec: { ...characterSpec },
      updatedAt: now,
    };
    setSavedCharacters((prev) => [entry, ...prev]);
    showToast(`キャラクター「${name}」を保存しました`);
  };

  const handleLoadCharacter = (char: SavedCharacter) => {
    setCharacterSpec({ ...DEFAULT_CHARACTER, ...char.spec });
    showToast(`キャラクター「${char.name}」を呼び出しました`);
  };

  const handleDeleteCharacter = (id: string) => {
    setSavedCharacters((prev) => prev.filter((c) => c.id !== id));
    showToast('キャラクターを削除しました');
  };

  const handleSavePreset = () => {
    const trimmed = presetName.trim();
    if (!trimmed) {
      showToast('プリセット名を入力してください');
      return;
    }
    const now = new Date().toLocaleString('ja-JP', {
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
    const newPreset: SavedPreset = {
      id: `preset_${Date.now()}`,
      name: trimmed,
      updatedAt: now,
      model,
      style,
      useQualityTags,
      useNegativePreset,
      tagDialect,
      danbooruUnderscore,
      eraMetaTag,
      styleMetaTag,
      characterSpec: { ...characterSpec },
      selectedTags: validSelectedTags,
      customPositive,
      customNegative,
      loras,
    };
    setSavedPresets((prev) => [newPreset, ...prev]);
    setPresetName('');
    showToast(`プリセット「${trimmed}」を保存しました`);
  };

  const handleDeletePreset = (id: string) => {
    setSavedPresets((prev) => prev.filter((p) => p.id !== id));
    showToast('プリセットを削除しました');
  };

  const handleExportJson = () => {
    if (savedPresets.length === 0) {
      showToast('エクスポートするプリセットがありません');
      return;
    }
    const blob = new Blob([JSON.stringify(savedPresets, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    a.href = url;
    a.download = `sd-prompt-presets-${dateStr}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('JSONファイルを書き出しました');
  };

  const handleImportJson = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    try {
      const text = await file.text();
      const parsed: unknown = JSON.parse(text);
      if (!Array.isArray(parsed)) {
        showToast('JSONの形式が不正です（配列ではありません）');
        return;
      }
      const validItems = parsed.filter(isValidPreset).map((item, idx) => ({
        ...item,
        id: `import_${Date.now()}_${idx}`,
        updatedAt: item.updatedAt || 'インポート済',
        tagDialect:
          item.tagDialect ?? (item.useDanbooruMode ? ('danbooru' as TagDialect) : ('none' as TagDialect)),
        danbooruUnderscore: Boolean(item.danbooruUnderscore),
        eraMetaTag: typeof item.eraMetaTag === 'string' ? item.eraMetaTag : '',
        styleMetaTag: typeof item.styleMetaTag === 'string' ? item.styleMetaTag : '',
        customPositive: typeof item.customPositive === 'string' ? item.customPositive : '',
        customNegative: typeof item.customNegative === 'string' ? item.customNegative : '',
        loras: Array.isArray(item.loras) ? item.loras : [],
      }));

      if (validItems.length === 0) {
        showToast('取り込める有効なプリセットがありませんでした');
        return;
      }
      setSavedPresets((prev) => [...validItems, ...prev]);
      showToast(`${validItems.length}件のプリセットを読み込みました`);
    } catch {
      showToast('JSONファイルの読み込みに失敗しました');
    }
  };

  const handleCopy = async (text: string, label: string, saveToHistory = false) => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      showToast(`${label}をコピーしました`);

      if (saveToHistory) {
        const entry: HistoryItem = {
          id: `${Date.now()}`,
          timestamp: new Date().toLocaleTimeString('ja-JP', {
            hour: '2-digit',
            minute: '2-digit',
          }),
          model,
          style,
          positive: activePositive,
          negative: activeNegative,
        };
        setHistory((prev) => [entry, ...prev].slice(0, 15));
      }
    } catch {
      showToast('クリップボードへのコピーに失敗しました');
    }
  };

  const clearAll = () => {
    setSelectedTags([]);
    setCustomPositive('');
    setCustomNegative('');
    setLoras([]);
    setCharacterSpec(DEFAULT_CHARACTER);
    setTagDialect('none');
    setDanbooruUnderscore(false);
    setEraMetaTag('');
    setStyleMetaTag('');
    setIsManualEdit(false);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div>
          <h1>SD Prompt Helper</h1>
          <p className="subtitle">
            Stable Diffusion WebUI Forge 向け（SDXL / Pony / SD1.5 / FLUX 対応）
          </p>
        </div>
        <div className="header-actions">
          {copyMessage && <div className="toast">{copyMessage}</div>}
          <a
            className="btn-link"
            href="https://pachisuro777.github.io/prompt-library/"
            target="_blank"
            rel="noreferrer"
          >
            プロンプト集 ↗
          </a>
          <button type="button" className="btn-secondary" onClick={() => setIsHelpOpen(true)}>
            ? 使い方
          </button>
        </div>
      </header>

      <section className="control-bar">
        <div className="control-group">
          <span className="group-label">1. モデル系統</span>
          <div className="button-row">
            {(['sdxl', 'pony', 'sd15', 'flux'] as ModelFamily[]).map((m) => (
              <button
                key={m}
                type="button"
                className={model === m ? 'btn-tab active' : 'btn-tab'}
                onClick={() => setModel(m)}
              >
                {m === 'pony' ? 'Pony / Illustrious' : m.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="control-group">
          <span className="group-label">2. 生成スタイル</span>
          <div className="button-row">
            <button
              type="button"
              className={style === 'photoreal' ? 'btn-tab active' : 'btn-tab'}
              onClick={() => setStyle('photoreal')}
            >
              実写・写真風
            </button>
            <button
              type="button"
              className={style === 'anime' ? 'btn-tab active' : 'btn-tab'}
              onClick={() => setStyle('anime')}
            >
              イラスト・アニメ
            </button>
          </div>
        </div>

        <div className="control-group sample-group">
          <span className="group-label">3. 用途別サンプル読込</span>
          <div className="button-row">
            {SAMPLE_PRESETS.map((sample) => (
              <button
                key={sample.id}
                type="button"
                className="btn-sample"
                title={sample.description}
                onClick={() => applyConfig(sample, sample.name)}
              >
                {sample.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="main-grid">
        {/* 左カラム：役割分離（①キャラ設定 / ②シーン・構図タグ / ③カラー・重み・LoRA） */}
        <section className="panel">
          <div className="panel-head">
            <h2>プロンプト構築</h2>
            <button type="button" className="btn-ghost" onClick={clearAll}>
              すべてクリア
            </button>
          </div>

          <div className="checkbox-row">
            <label>
              <input
                type="checkbox"
                checked={useQualityTags}
                onChange={(e) => setUseQualityTags(e.target.checked)}
              />
              品質・スタイル導入タグを自動付与
            </label>
            {spec.supportsNegative && (
              <label>
                <input
                  type="checkbox"
                  checked={useNegativePreset}
                  onChange={(e) => setUseNegativePreset(e.target.checked)}
                />
                推奨ネガティブプロンプトを使用
              </label>
            )}
          </div>

          {model !== 'flux' && (
            <div className="meta-options-bar">
              <label>
                タグ最適化モード
                <select
                  value={tagDialect}
                  onChange={(e) => setTagDialect(e.target.value as TagDialect)}
                >
                  <option value="none">OFF（標準）</option>
                  <option value="danbooru">Danbooru 最適化</option>
                  <option value="e621">e621 最適化（獣人・ケモノ系）</option>
                </select>
              </label>

              <label>
                年代メタタグ
                <select value={eraMetaTag} onChange={(e) => setEraMetaTag(e.target.value)}>
                  {ERA_META_OPTIONS.map((o) => (
                    <option key={o.label} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                画風メタタグ
                <select value={styleMetaTag} onChange={(e) => setStyleMetaTag(e.target.value)}>
                  {STYLE_META_OPTIONS.map((o) => (
                    <option key={o.label} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </label>

              {tagDialect !== 'none' && (
                <label className="underscore-check">
                  <input
                    type="checkbox"
                    checked={danbooruUnderscore}
                    onChange={(e) => setDanbooruUnderscore(e.target.checked)}
                  />
                  アンダースコア (`_`)
                </label>
              )}
            </div>
          )}

          {model !== 'flux' && tagDialect !== 'none' && (
            <div className="danbooru-quick-box">
              <h3>
                {tagDialect === 'e621'
                  ? 'e621 定番タグ（クリックで追記）'
                  : 'Danbooru 定番タグ（クリックで追記）'}
              </h3>
              <div className="tag-list">
                {(tagDialect === 'e621' ? E621_QUICK_TAGS : DANBOORU_QUICK_TAGS).map((item) => (
                  <button
                    key={item.tag}
                    type="button"
                    className="tag-chip"
                    onClick={() => {
                      setCustomPositive((prev) => {
                        const trimmed = prev.trim();
                        if (!trimmed) return item.tag;
                        return trimmed.endsWith(',')
                          ? `${trimmed} ${item.tag}`
                          : `${trimmed}, ${item.tag}`;
                      });
                      showToast(`「${item.tag}」を追記しました`);
                    }}
                  >
                    + {item.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* ブロック1: キャラクター設定（常時反映） */}
          <CharacterBuilder
            spec={characterSpec}
            onChangeSpec={setCharacterSpec}
            onReset={handleResetCharacter}
            savedCharacters={savedCharacters}
            onSaveCharacter={handleSaveCharacter}
            onLoadCharacter={handleLoadCharacter}
            onDeleteCharacter={handleDeleteCharacter}
          />

          {/* ブロック2: シーン・構図タグ（5カテゴリ） */}
          <div className="collapsible-section">
            <div className="panel-head">
              <div className="char-title-row">
                <button
                  type="button"
                  className="btn-mini"
                  onClick={() => setIsSceneTagsOpen((prev) => !prev)}
                  aria-expanded={isSceneTagsOpen}
                >
                  {isSceneTagsOpen ? '▼ 閉じる' : '▶ 開く'}
                </button>
                <h3>
                  シーン・構図タグ（選択中: {validSelectedTags.length}件）
                </h3>
              </div>
            </div>

            {isSceneTagsOpen && (
              <div className="collapsible-body">
                {CATEGORIES.map((cat) => {
                  const items = TAG_OPTIONS.filter(
                    (t) => t.category === cat && (!t.styles || t.styles.includes(style))
                  );
                  if (items.length === 0) return null;
                  return (
                    <div key={cat} className="category-block">
                      <h3>{CATEGORY_LABELS[cat]}</h3>
                      <div className="tag-list">
                        {items.map((item) => {
                          const active = validSelectedTags.some((s) => s.id === item.id);
                          return (
                            <button
                              key={item.id}
                              type="button"
                              className={active ? 'tag-chip active' : 'tag-chip'}
                              onClick={() => toggleTag(item.id)}
                              title={item.tag}
                            >
                              {item.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* ブロック3: カラー・順番＆重み・LoRA */}
          <div className="collapsible-section">
            <div className="panel-head">
              <div className="char-title-row">
                <button
                  type="button"
                  className="btn-mini"
                  onClick={() => setIsToolsOpen((prev) => !prev)}
                  aria-expanded={isToolsOpen}
                >
                  {isToolsOpen ? '▼ 閉じる' : '▶ 開く'}
                </button>
                <h3>
                  カラー・順番＆重み・LoRA（LoRA: {loras.filter((l) => l.enabled).length}件）
                </h3>
              </div>
            </div>

            {isToolsOpen && (
              <div className="collapsible-body">
                {/* カラーパレット */}
                <div className="color-palette-box no-top-border">
                  <div className="color-palette-head">
                    <h3>カラータグ挿入（英語色名へ自動変換）</h3>
                    <div className="color-target-tabs">
                      {COLOR_TARGETS.map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          className={colorTarget === t.id ? 'btn-mini active-mini' : 'btn-mini'}
                          onClick={() => setColorTarget(t.id)}
                        >
                          {t.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="swatch-grid">
                    {COLOR_SWATCHES.map((sw) => (
                      <button
                        key={sw.id}
                        type="button"
                        className="swatch-btn"
                        title={`${sw.en} (${sw.label})`}
                        onClick={() => insertColorTag(sw.en)}
                      >
                        <span className="swatch-dot" style={{ backgroundColor: sw.hex }} />
                        <span>{sw.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* 選択中シーンタグの重み＆順番 */}
                {validSelectedTags.length > 0 && (
                  <div className="selected-weights">
                    <h3>
                      シーンタグの順番・重み調整{' '}
                      {!spec.supportsWeights && <span className="badge">FLUXは重み無効</span>}
                    </h3>
                    <div className="weight-list">
                      {validSelectedTags.map((s, idx) => {
                        const opt = tagMap.get(s.id);
                        if (!opt) return null;
                        return (
                          <div key={s.id} className="weight-item">
                            <span>
                              <small className="order-num">{idx + 1}.</small> {opt.label}
                            </span>
                            <div className="weight-controls">
                              <button
                                type="button"
                                disabled={idx === 0}
                                title="上へ（優先度を上げる）"
                                onClick={() => moveTag(idx, -1)}
                              >
                                ↑
                              </button>
                              <button
                                type="button"
                                disabled={idx === validSelectedTags.length - 1}
                                title="下へ（優先度を下げる）"
                                onClick={() => moveTag(idx, 1)}
                              >
                                ↓
                              </button>
                              {spec.supportsWeights && (
                                <>
                                  <button type="button" onClick={() => updateWeight(s.id, -0.1)}>
                                    -
                                  </button>
                                  <span className="weight-val">{s.weight.toFixed(1)}</span>
                                  <button type="button" onClick={() => updateWeight(s.id, 0.1)}>
                                    +
                                  </button>
                                </>
                              )}
                              <button
                                type="button"
                                className="btn-remove"
                                onClick={() => toggleTag(s.id)}
                              >
                                ×
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* LoRAビルダー */}
                <div className="lora-box">
                  <h3>LoRA ビルダー</h3>
                  <div className="lora-add-row">
                    <input
                      type="text"
                      placeholder="LoRA名（例: add-detail-xl）"
                      value={loraNameInput}
                      onChange={(e) => setLoraNameInput(e.target.value)}
                    />
                    <input
                      type="text"
                      placeholder="トリガーワード（任意）"
                      value={loraTriggerInput}
                      onChange={(e) => setLoraTriggerInput(e.target.value)}
                    />
                    <button type="button" className="btn-secondary" onClick={handleAddLora}>
                      追加
                    </button>
                  </div>
                  {loras.length > 0 && (
                    <div className="lora-list">
                      {loras.map((lora) => (
                        <div
                          key={lora.id}
                          className={lora.enabled ? 'lora-item' : 'lora-item disabled'}
                        >
                          <div className="lora-item-top">
                            <label className="lora-check">
                              <input
                                type="checkbox"
                                checked={lora.enabled}
                                onChange={() => toggleLoraEnabled(lora.id)}
                              />
                              <code>&lt;lora:{lora.name}:{lora.weight.toFixed(2)}&gt;</code>
                            </label>
                            <button
                              type="button"
                              className="btn-mini btn-danger"
                              onClick={() => removeLora(lora.id)}
                            >
                              削除
                            </button>
                          </div>
                          <div className="lora-slider-row">
                            <input
                              type="range"
                              min={-1}
                              max={2}
                              step={0.05}
                              value={lora.weight}
                              onChange={(e) => updateLoraWeight(lora.id, Number(e.target.value))}
                            />
                            <span className="weight-val">{lora.weight.toFixed(2)}</span>
                          </div>
                          {lora.trigger && (
                            <div className="lora-trigger-note">Trigger: {lora.trigger}</div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="custom-inputs">
            <label>
              <div className="input-label-row">
                <span>自由追記（Positive / 英語）</span>
                <div className="translate-actions">
                  <button
                    type="button"
                    className="btn-mini"
                    onClick={() => openTranslate('google', customPositive)}
                  >
                    Google翻訳 ↗
                  </button>
                  <button
                    type="button"
                    className="btn-mini"
                    onClick={() => openTranslate('deepl', customPositive)}
                  >
                    DeepL ↗
                  </button>
                </div>
              </div>
              <input
                type="text"
                placeholder="英語を入力（日本語を入れて右の翻訳ボタンも可）"
                value={customPositive}
                onChange={(e) => setCustomPositive(e.target.value)}
              />
            </label>
            {spec.supportsNegative && (
              <label>
                <div className="input-label-row">
                  <span>自由追記（Negative / 英語）</span>
                  <div className="translate-actions">
                    <button
                      type="button"
                      className="btn-mini"
                      onClick={() => openTranslate('google', customNegative)}
                    >
                      Google翻訳 ↗
                    </button>
                    <button
                      type="button"
                      className="btn-mini"
                      onClick={() => openTranslate('deepl', customNegative)}
                    >
                      DeepL ↗
                    </button>
                  </div>
                </div>
                <input
                  type="text"
                  placeholder="例: monochrome, hat"
                  value={customNegative}
                  onChange={(e) => setCustomNegative(e.target.value)}
                />
              </label>
            )}
          </div>
        </section>

        {/* 右カラム：出力・共通プロンプト集保存・PNG Info・マイプリセット・履歴 */}
        <section className="panel output-panel">
          <div className="panel-head">
            <h2>出力プロンプト</h2>
            <label className="manual-toggle">
              <input
                type="checkbox"
                checked={isManualEdit}
                onChange={(e) => toggleManualEdit(e.target.checked)}
              />
              手動編集モード
            </label>
          </div>

          {isManualEdit && (
            <div className="manual-notice">
              手動編集モード中です。左側のタグ変更は自動反映されません（チェックを外すと自動生成に戻ります）。
            </div>
          )}

          <div className="output-block">
            <div className="output-head">
              <span>Positive Prompt</span>
              <button
                type="button"
                className="btn-primary"
                onClick={() => handleCopy(activePositive, 'Positive Prompt', true)}
              >
                コピー
              </button>
            </div>
            <textarea
              readOnly={!isManualEdit}
              rows={5}
              value={activePositive}
              onChange={(e) => setManualPositive(e.target.value)}
            />
            <div className="token-counter">
              {model === 'flux' ? (
                <span>概算: 約 {positiveTokens.tokens} tokens（FLUX / T5）</span>
              ) : (
                <span className={positiveTokens.tokens > 75 ? 'token-warn' : ''}>
                  概算: 約 {positiveTokens.tokens} / {positiveTokens.limit} tokens（
                  {positiveTokens.chunks}チャンク / LoRA除く）
                </span>
              )}
            </div>
          </div>

          <div className="output-block">
            <div className="output-head">
              <span>Negative Prompt</span>
              <button
                type="button"
                className="btn-secondary"
                disabled={!spec.supportsNegative || !activeNegative}
                onClick={() => handleCopy(activeNegative, 'Negative Prompt')}
              >
                コピー
              </button>
            </div>
            {spec.supportsNegative ? (
              <>
                <textarea
                  readOnly={!isManualEdit}
                  rows={4}
                  value={activeNegative}
                  onChange={(e) => setManualNegative(e.target.value)}
                />
                <div className="token-counter">
                  <span className={negativeTokens.tokens > 75 ? 'token-warn' : ''}>
                    概算: 約 {negativeTokens.tokens} / {negativeTokens.limit} tokens（
                    {negativeTokens.chunks}チャンク）
                  </span>
                </div>
              </>
            ) : (
              <div className="info-box">
                FLUX系（標準 CFG=1.0）では Negative Prompt は無効のため、空欄のまま生成してください。
              </div>
            )}
          </div>

          {/* 共通プロンプト集へ直接保存 */}
          <div className="shared-save-box">
            <div className="shared-save-head">
              <h3>共通プロンプト集へ保存</h3>
              <a
                className="shared-open-link"
                href="https://pachisuro777.github.io/prompt-library/"
                target="_blank"
                rel="noreferrer"
              >
                一覧を開く ↗
              </a>
            </div>
            <div className="shared-save-row">
              <input
                type="text"
                placeholder="プロンプトの名前（例：夕暮れの海辺ポートレート）"
                value={libraryTitle}
                onChange={(e) => setLibraryTitle(e.target.value)}
              />
              <select
                aria-label="保存先カテゴリ"
                value={libraryCategory}
                onChange={(e) => setLibraryCategory(e.target.value)}
              >
                {sharedCategories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              <button
                type="button"
                className="btn-primary"
                disabled={!activePositive.trim()}
                onClick={handleSaveToSharedLibrary}
              >
                保存
              </button>
            </div>
          </div>

          <div className="forge-spec-box">
            <h3>WebUI Forge 推奨設定（{spec.name}）</h3>
            <ul>
              <li>
                <strong>UI Preset:</strong> <code>{spec.uiPreset}</code>
              </li>
              <li>
                <strong>推奨解像度:</strong> 正方形 {spec.recommendedSize.square} / 縦{' '}
                {spec.recommendedSize.portrait} / 横 {spec.recommendedSize.landscape}
              </li>
              <li>
                <strong>Sampling steps:</strong> {spec.steps}
              </li>
              <li>
                <strong>CFG Scale:</strong> {spec.cfg}
              </li>
              <li>
                <strong>Sampler:</strong> {spec.sampler}
              </li>
            </ul>
            <p className="spec-note">{spec.note}</p>
          </div>

          {/* PNG Info 逆引き読込 */}
          <PngInfoReader
            onApplyToManual={handleApplyPngInfo}
            onCopyText={(text, label) => void handleCopy(text, label)}
          />

          {/* マイプリセット管理 */}
          <div className="preset-box">
            <div className="panel-head">
              <h3>マイプリセット（{savedPresets.length}件）</h3>
              <div className="preset-io-actions">
                <button type="button" className="btn-mini" onClick={handleExportJson}>
                  JSON保存
                </button>
                <button
                  type="button"
                  className="btn-mini"
                  onClick={() => fileInputRef.current?.click()}
                >
                  JSON読込
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/json,.json"
                  style={{ display: 'none' }}
                  onChange={handleImportJson}
                />
              </div>
            </div>

            <div className="preset-save-row">
              <input
                type="text"
                placeholder="現在の構成に名前を付けて保存..."
                value={presetName}
                onChange={(e) => setPresetName(e.target.value)}
              />
              <button type="button" className="btn-primary" onClick={handleSavePreset}>
                保存
              </button>
            </div>

            {savedPresets.length > 0 && (
              <ul className="preset-list">
                {savedPresets.map((p) => (
                  <li key={p.id}>
                    <div className="preset-info">
                      <strong>{p.name}</strong>
                      <span>
                        {p.model.toUpperCase()} / {p.style} / {p.updatedAt}
                      </span>
                    </div>
                    <div className="preset-item-actions">
                      <button
                        type="button"
                        className="btn-mini"
                        onClick={() => applyConfig(p, p.name)}
                      >
                        読込
                      </button>
                      <button
                        type="button"
                        className="btn-mini btn-danger"
                        onClick={() => handleDeletePreset(p.id)}
                      >
                        削除
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* コピー履歴 */}
          {history.length > 0 && (
            <div className="history-box">
              <div className="panel-head">
                <h3>コピー履歴（最新15件）</h3>
                <button type="button" className="btn-ghost" onClick={() => setHistory([])}>
                  履歴削除
                </button>
              </div>
              <ul className="history-list">
                {history.map((item) => (
                  <li key={item.id}>
                    <div className="history-meta">
                      <span>
                        {item.timestamp} / {item.model.toUpperCase()} / {item.style}
                      </span>
                      <button
                        type="button"
                        className="btn-mini"
                        onClick={() => handleCopy(item.positive, '履歴のPositive')}
                      >
                        再コピー
                      </button>
                    </div>
                    <p className="history-text">{item.positive}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      </div>

      <HelpModal isOpen={isHelpOpen} onClose={() => setIsHelpOpen(false)} />
    </div>
  );
}