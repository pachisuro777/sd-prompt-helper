import { useState } from 'react';
import type { CharacterSpec, SavedCharacter } from '../types/sd';

interface CharacterBuilderProps {
  enabled: boolean;
  onToggleEnabled: (enabled: boolean) => void;
  spec: CharacterSpec;
  onChangeSpec: (spec: CharacterSpec) => void;
  savedCharacters: SavedCharacter[];
  onSaveCharacter: (name: string) => void;
  onLoadCharacter: (char: SavedCharacter) => void;
  onDeleteCharacter: (id: string) => void;
}

const GENDER_OPTIONS = [
  { label: '女性（1人）', value: '1girl, solo' },
  { label: '男性（1人）', value: '1boy, solo' },
];

const AGE_OPTIONS = [
  { label: '20代前半', value: 'in her early 20s' },
  { label: '20代後半', value: 'in her late 20s' },
  { label: '30代', value: 'in her 30s' },
  { label: '大人（指定なし）', value: 'adult' },
];

const ETHNICITY_OPTIONS = [
  { label: '日本人', value: 'Japanese' },
  { label: '東アジア系', value: 'East Asian' },
  { label: '欧米系', value: 'Caucasian' },
  { label: '指定なし', value: '' },
];

const BUILD_OPTIONS = [
  { label: 'スリム', value: 'slim build' },
  { label: '標準', value: 'average build' },
  { label: 'アスリート・引き締まった', value: 'athletic build' },
  { label: '指定なし', value: '' },
];

const HAIRSTYLE_OPTIONS = [
  { label: 'ロングストレート', value: 'long straight hair' },
  { label: 'ロングウェーブ', value: 'long wavy hair' },
  { label: 'ボブカット', value: 'bob hair' },
  { label: 'ショートヘア', value: 'short hair' },
  { label: 'ポニーテール', value: 'ponytail' },
  { label: 'お団子ヘア', value: 'hair bun' },
];

const COLOR_OPTIONS = [
  { label: '黒', value: 'black' },
  { label: 'ダークブラウン', value: 'dark brown' },
  { label: '茶', value: 'brown' },
  { label: '金', value: 'blonde' },
  { label: '銀・白', value: 'silver' },
  { label: '青', value: 'blue' },
  { label: '緑', value: 'emerald' },
  { label: '赤', value: 'crimson' },
  { label: 'ピンク', value: 'pastel pink' },
];

export default function CharacterBuilder({
  enabled,
  onToggleEnabled,
  spec,
  onChangeSpec,
  savedCharacters,
  onSaveCharacter,
  onLoadCharacter,
  onDeleteCharacter,
}: CharacterBuilderProps) {
  const [charName, setCharName] = useState('');

  const update = <K extends keyof CharacterSpec>(key: K, value: CharacterSpec[K]) => {
    onChangeSpec({ ...spec, [key]: value });
  };

  const handleSave = () => {
    const trimmed = charName.trim();
    if (!trimmed) return;
    onSaveCharacter(trimmed);
    setCharName('');
  };

  return (
    <div className="char-builder-box">
      <div className="panel-head">
        <h3>CharacterBuilder（人物特徴の構造化）</h3>
        <label className="manual-toggle">
          <input
            type="checkbox"
            checked={enabled}
            onChange={(e) => onToggleEnabled(e.target.checked)}
          />
          プロンプトへ自動挿入
        </label>
      </div>

      {enabled && (
        <div className="char-builder-body">
          <div className="char-grid">
            <label>
              性別
              <select value={spec.gender} onChange={(e) => update('gender', e.target.value)}>
                {GENDER_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </label>

            <label>
              年齢層
              <select value={spec.ageGroup} onChange={(e) => update('ageGroup', e.target.value)}>
                {AGE_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </label>

            <label>
              系統
              <select value={spec.ethnicity} onChange={(e) => update('ethnicity', e.target.value)}>
                {ETHNICITY_OPTIONS.map((o) => (
                  <option key={o.label} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </label>

            <label>
              体型
              <select value={spec.build} onChange={(e) => update('build', e.target.value)}>
                {BUILD_OPTIONS.map((o) => (
                  <option key={o.label} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </label>

            <label>
              髪型
              <select value={spec.hairStyle} onChange={(e) => update('hairStyle', e.target.value)}>
                {HAIRSTYLE_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </label>

            <label>
              髪色
              <select value={spec.hairColor} onChange={(e) => update('hairColor', e.target.value)}>
                {COLOR_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </label>

            <label>
              瞳の色
              <select value={spec.eyeColor} onChange={(e) => update('eyeColor', e.target.value)}>
                {COLOR_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </label>

            <label>
              基本服装（英語）
              <input
                type="text"
                value={spec.outfit}
                placeholder="例: white shirt, cafe apron"
                onChange={(e) => update('outfit', e.target.value)}
              />
            </label>
          </div>

          <label className="char-extra-label">
            固有特徴・小物（英語・任意）
            <input
              type="text"
              value={spec.extra}
              placeholder="例: cool beauty features, silver earrings, glasses"
              onChange={(e) => update('extra', e.target.value)}
            />
          </label>

          <div className="preset-save-row">
            <input
              type="text"
              placeholder="キャラクター名（例: カフェ店員A）"
              value={charName}
              onChange={(e) => setCharName(e.target.value)}
            />
            <button type="button" className="btn-secondary" onClick={handleSave}>
              キャラ保存
            </button>
          </div>

          {savedCharacters.length > 0 && (
            <ul className="preset-list">
              {savedCharacters.map((c) => (
                <li key={c.id}>
                  <div className="preset-info">
                    <strong>{c.name}</strong>
                    <span>{c.updatedAt}</span>
                  </div>
                  <div className="preset-item-actions">
                    <button
                      type="button"
                      className="btn-mini"
                      onClick={() => onLoadCharacter(c)}
                    >
                      呼出
                    </button>
                    <button
                      type="button"
                      className="btn-mini btn-danger"
                      onClick={() => onDeleteCharacter(c.id)}
                    >
                      削除
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}