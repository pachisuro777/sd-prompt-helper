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
  { label: '中性的（1人）', value: 'androgynous person, solo' },
];

const AGE_OPTIONS = [
  { label: '10代後半（学生世代）', value: 'late teens' },
  { label: '20代前半', value: 'in her early 20s' },
  { label: '20代後半', value: 'in her late 20s' },
  { label: '30代', value: 'in her 30s' },
  { label: '40代〜50代（ミドル）', value: 'middle-aged' },
  { label: '60代以上（シニア）', value: 'elderly' },
  { label: '大人（指定なし）', value: 'adult' },
];

const RACE_OPTIONS = [
  { label: '人間（指定なし）', value: '' },
  { label: 'エルフ（尖り耳）', value: 'elf, pointy ears' },
  { label: 'ダークエルフ', value: 'dark elf, pointy ears, dark skin' },
  { label: '獣人・猫耳（ケモミミ）', value: 'cat ears, animal ears, kemonomimi' },
  { label: '狐耳', value: 'fox ears, animal ears, kemonomimi' },
  { label: '天使（翼・光輪）', value: 'angel, white wings, halo' },
  { label: '悪魔・サキュバス（角・翼）', value: 'demon, horns, demon wings' },
  { label: 'アンドロイド・サイボーグ', value: 'android, mechanical parts, cyberpunk' },
  { label: '吸血鬼（ヴァンパイア）', value: 'vampire, pale skin, red eyes' },
];

const ETHNICITY_OPTIONS = [
  { label: '日本人', value: 'Japanese' },
  { label: '東アジア系', value: 'East Asian' },
  { label: '欧米系', value: 'Caucasian' },
  { label: 'ハーフ・ミックス', value: 'mixed ethnicity' },
  { label: '指定なし（ファンタジー等）', value: '' },
];

const OCCUPATION_OPTIONS = [
  { label: '指定なし', value: '' },
  { label: 'カフェ店員・バリスタ', value: 'cafe barista' },
  { label: 'オフィスワーカー・会社員', value: 'office worker' },
  { label: '学生', value: 'student' },
  { label: '医師・看護師', value: 'medical professional' },
  { label: 'アイドル・歌手', value: 'pop idol, singer' },
  { label: '騎士・剣士', value: 'armored knight, swordsman' },
  { label: '魔法使い・魔女', value: 'mage, witch' },
  { label: '巫女', value: 'shrine maiden, miko' },
  { label: 'メイド', value: 'maid' },
  { label: '探偵・捜査官', value: 'detective' },
  { label: 'サイバーパンク・ハッカー', value: 'cyberpunk hacker' },
];

const FACE_VIBE_OPTIONS = [
  { label: '指定なし', value: '' },
  { label: 'クールビューティー', value: 'cool beauty features, sharp eyes' },
  { label: '優しく穏やか', value: 'gentle facial features, warm expression' },
  { label: '知的・上品', value: 'elegant and intelligent look' },
  { label: '元気・親しみやすい', value: 'cheerful and friendly face' },
  { label: 'ミステリアス', value: 'mysterious gaze, alluring atmosphere' },
];

const BUILD_OPTIONS = [
  { label: 'スリム', value: 'slim build' },
  { label: '標準', value: 'average build' },
  { label: '小柄・華奢', value: 'petite, slender build' },
  { label: '高身長・モデル体型', value: 'tall, model proportions' },
  { label: 'アスリート・引き締まった', value: 'athletic build, toned' },
  { label: '指定なし', value: '' },
];

const HAIRSTYLE_OPTIONS = [
  { label: 'ロングストレート', value: 'long straight hair' },
  { label: 'ロングウェーブ', value: 'long wavy hair' },
  { label: 'セミロング', value: 'medium hair' },
  { label: 'ボブカット', value: 'bob hair' },
  { label: 'ショートヘア', value: 'short hair' },
  { label: 'ポニーテール', value: 'ponytail' },
  { label: 'ツインテール', value: 'twintails' },
  { label: 'お団子ヘア', value: 'hair bun' },
  { label: '三つ編み', value: 'braided hair' },
];

const COLOR_OPTIONS = [
  { label: '黒', value: 'black' },
  { label: 'ダークブラウン', value: 'dark brown' },
  { label: '茶', value: 'brown' },
  { label: '金', value: 'blonde' },
  { label: '銀・白', value: 'silver' },
  { label: '青', value: 'blue' },
  { label: '水色', value: 'sky blue' },
  { label: '緑・エメラルド', value: 'emerald' },
  { label: '赤・深紅', value: 'crimson' },
  { label: 'ピンク', value: 'pastel pink' },
  { label: '紫', value: 'lavender' },
];

const ACCESSORIES_OPTIONS = [
  { label: 'なし', value: '' },
  { label: '眼鏡（メガネ）', value: 'wearing glasses' },
  { label: 'サングラス', value: 'wearing sunglasses' },
  { label: 'イヤリング・ピアス', value: 'silver earrings' },
  { label: 'ネックレス・チョーカー', value: 'necklace' },
  { label: '帽子・ベレー帽', value: 'wearing a beret' },
  { label: 'ヘッドホン', value: 'headphones around neck' },
  { label: 'リボン・髪飾り', value: 'hair ribbon' },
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
        <h3>CharacterBuilder（詳細キャラクター設定）</h3>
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
              年代
              <select value={spec.ageGroup} onChange={(e) => update('ageGroup', e.target.value)}>
                {AGE_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </label>

            <label>
              種族
              <select value={spec.race} onChange={(e) => update('race', e.target.value)}>
                {RACE_OPTIONS.map((o) => (
                  <option key={o.label} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </label>

            <label>
              国籍・系統
              <select value={spec.ethnicity} onChange={(e) => update('ethnicity', e.target.value)}>
                {ETHNICITY_OPTIONS.map((o) => (
                  <option key={o.label} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </label>

            <label>
              職業・役割
              <select value={spec.occupation} onChange={(e) => update('occupation', e.target.value)}>
                {OCCUPATION_OPTIONS.map((o) => (
                  <option key={o.label} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </label>

            <label>
              顔立ち・雰囲気
              <select value={spec.faceVibe} onChange={(e) => update('faceVibe', e.target.value)}>
                {FACE_VIBE_OPTIONS.map((o) => (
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
              小物・アクセサリー
              <select
                value={spec.accessories}
                onChange={(e) => update('accessories', e.target.value)}
              >
                {ACCESSORIES_OPTIONS.map((o) => (
                  <option key={o.label} value={o.value}>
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
            その他固有特徴（英語・任意）
            <input
              type="text"
              value={spec.extra}
              placeholder="例: beauty mark under eye, holding a sword"
              onChange={(e) => update('extra', e.target.value)}
            />
          </label>

          <div className="preset-save-row">
            <input
              type="text"
              placeholder="キャラクター名（例: エルフ魔法使いA）"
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