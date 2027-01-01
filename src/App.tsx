import { useEffect, useMemo, useState } from 'react';
import {
  CATEGORY_LABELS,
  MODEL_SPECS,
  TAG_OPTIONS,
} from './data/presets';
import type {
  ArtStyle,
  HistoryItem,
  ModelFamily,
  SelectedTag,
  TagCategory,
} from './types/sd';
import { buildNegativePrompt, buildPositivePrompt } from './utils/promptBuilder';
import './App.css';

const HISTORY_KEY = 'sd_prompt_helper_history_v1';

const CATEGORIES: TagCategory[] = [
  'subject',
  'hair',
  'expression',
  'outfit',
  'pose',
  'background',
  'lighting',
  'camera',
];

function loadHistory(): HistoryItem[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    return raw ? (JSON.parse(raw) as HistoryItem[]) : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [model, setModel] = useState<ModelFamily>('sdxl');
  const [style, setStyle] = useState<ArtStyle>('photoreal');
  const [useQualityTags, setUseQualityTags] = useState(true);
  const [useNegativePreset, setUseNegativePreset] = useState(true);
  const [selectedTags, setSelectedTags] = useState<SelectedTag[]>([
    { id: '1girl_jp', weight: 1.0 },
    { id: 'exp_soft_smile', weight: 1.0 },
    { id: 'light_natural', weight: 1.0 },
  ]);
  const [customPositive, setCustomPositive] = useState('');
  const [customNegative, setCustomNegative] = useState('');
  const [copyMessage, setCopyMessage] = useState('');
  const [history, setHistory] = useState<HistoryItem[]>(() => loadHistory());

  const spec = MODEL_SPECS[model];
  const tagMap = useMemo(() => new Map(TAG_OPTIONS.map((t) => [t.id, t])), []);

  useEffect(() => {
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
    } catch {
      // ignore storage quota errors
    }
  }, [history]);

  const positivePrompt = useMemo(
    () =>
      buildPositivePrompt({
        model,
        style,
        useQualityTags,
        selectedTags,
        customPositive,
      }),
    [model, style, useQualityTags, selectedTags, customPositive]
  );

  const negativePrompt = useMemo(
    () =>
      buildNegativePrompt({
        model,
        style,
        useNegativePreset,
        customNegative,
      }),
    [model, style, useNegativePreset, customNegative]
  );

  const toggleTag = (id: string) => {
    setSelectedTags((prev) =>
      prev.some((t) => t.id === id)
        ? prev.filter((t) => t.id !== id)
        : [...prev, { id, weight: 1.0 }]
    );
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

  const handleCopy = async (text: string, label: string, saveToHistory = false) => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopyMessage(`${label}をコピーしました`);
      setTimeout(() => setCopyMessage(''), 2000);

      if (saveToHistory) {
        const entry: HistoryItem = {
          id: `${Date.now()}`,
          timestamp: new Date().toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' }),
          model,
          style,
          positive: positivePrompt,
          negative: negativePrompt,
        };
        setHistory((prev) => [entry, ...prev].slice(0, 15));
      }
    } catch {
      setCopyMessage('クリップボードへのコピーに失敗しました');
    }
  };

  const clearAll = () => {
    setSelectedTags([]);
    setCustomPositive('');
    setCustomNegative('');
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div>
          <h1>SD Prompt Helper</h1>
          <p className="subtitle">Stable Diffusion WebUI Forge 向け（SDXL / SD1.5 / FLUX 対応）</p>
        </div>
        {copyMessage && <div className="toast">{copyMessage}</div>}
      </header>

      <section className="control-bar">
        <div className="control-group">
          <span className="group-label">1. モデル系統</span>
          <div className="button-row">
            {(['sdxl', 'sd15', 'flux'] as ModelFamily[]).map((m) => (
              <button
                key={m}
                type="button"
                className={model === m ? 'btn-tab active' : 'btn-tab'}
                onClick={() => setModel(m)}
              >
                {m.toUpperCase()}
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
      </section>

      <div className="main-grid">
        {/* 左カラム：タグ選択 */}
        <section className="panel">
          <div className="panel-head">
            <h2>タグ選択</h2>
            <button type="button" className="btn-ghost" onClick={clearAll}>
              選択クリア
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
                    const active = selectedTags.some((s) => s.id === item.id);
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

          {selectedTags.length > 0 && (
            <div className="selected-weights">
              <h3>
                選択中タグの重み調整 {!spec.supportsWeights && <span className="badge">FLUXは重み無効</span>}
              </h3>
              <div className="weight-list">
                {selectedTags.map((s) => {
                  const opt = tagMap.get(s.id);
                  if (!opt) return null;
                  return (
                    <div key={s.id} className="weight-item">
                      <span>{opt.label}</span>
                      <div className="weight-controls">
                        {spec.supportsWeights && (
                          <>
                            <button type="button" onClick={() => updateWeight(s.id, -0.1)}>-</button>
                            <span className="weight-val">{s.weight.toFixed(1)}</span>
                            <button type="button" onClick={() => updateWeight(s.id, 0.1)}>+</button>
                          </>
                        )}
                        <button type="button" className="btn-remove" onClick={() => toggleTag(s.id)}>
                          ×
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="custom-inputs">
            <label>
              自由追記（Positive / 英語）
              <input
                type="text"
                placeholder="例: holding a coffee cup, wearing glasses"
                value={customPositive}
                onChange={(e) => setCustomPositive(e.target.value)}
              />
            </label>
            {spec.supportsNegative && (
              <label>
                自由追記（Negative / 英語）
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

        {/* 右カラム：出力とForge推奨設定 */}
        <section className="panel output-panel">
          <h2>出力プロンプト</h2>

          <div className="output-block">
            <div className="output-head">
              <span>Positive Prompt</span>
              <button
                type="button"
                className="btn-primary"
                onClick={() => handleCopy(positivePrompt, 'Positive Prompt', true)}
              >
                コピー
              </button>
            </div>
            <textarea readOnly rows={5} value={positivePrompt} />
          </div>

          <div className="output-block">
            <div className="output-head">
              <span>Negative Prompt</span>
              <button
                type="button"
                className="btn-secondary"
                disabled={!spec.supportsNegative || !negativePrompt}
                onClick={() => handleCopy(negativePrompt, 'Negative Prompt')}
              >
                コピー
              </button>
            </div>
            {spec.supportsNegative ? (
              <textarea readOnly rows={4} value={negativePrompt} />
            ) : (
              <div className="info-box">
                FLUX系（標準 CFG=1.0）では Negative Prompt は無効のため、空欄のまま生成してください。
              </div>
            )}
          </div>

          <div className="forge-spec-box">
            <h3>WebUI Forge 推奨設定（{spec.name}）</h3>
            <ul>
              <li><strong>UI Preset:</strong> <code>{spec.uiPreset}</code></li>
              <li><strong>推奨解像度:</strong> 正方形 {spec.recommendedSize.square} / 縦 {spec.recommendedSize.portrait} / 横 {spec.recommendedSize.landscape}</li>
              <li><strong>Sampling steps:</strong> {spec.steps}</li>
              <li><strong>CFG Scale:</strong> {spec.cfg}</li>
              <li><strong>Sampler:</strong> {spec.sampler}</li>
            </ul>
            <p className="spec-note">{spec.note}</p>
          </div>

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
                      <span>{item.timestamp} / {item.model.toUpperCase()} / {item.style}</span>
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
    </div>
  );
}