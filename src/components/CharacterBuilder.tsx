import { useState } from 'react';
import type { ItemCategory } from '../data/itemDictionary';
import type { CharacterSpec, SavedCharacter } from '../types/sd';
import ItemDictionaryModal from './ItemDictionaryModal';

interface CharacterBuilderProps {
  spec: CharacterSpec;
  onChangeSpec: (spec: CharacterSpec) => void;
  onReset: () => void;
  savedCharacters: SavedCharacter[];
  onSaveCharacter: (name: string) => void;
  onLoadCharacter: (char: SavedCharacter) => void;
  onDeleteCharacter: (id: string) => void;
}

const GENDER_OPTIONS = [
  { label: '指定なし', value: '' },
  { label: '女性', value: '1girl, solo' },
  { label: '男性', value: '1boy, solo' },
  { label: '中性的', value: 'androgynous person, solo' },
];

const AGE_OPTIONS = [
  { label: '指定なし', value: '' },
  { label: '10代後半（学生世代）', value: 'late teens' },
  { label: '20代前半', value: 'in her early 20s' },
  { label: '20代後半', value: 'in her late 20s' },
  { label: '30代', value: 'in her 30s' },
  { label: '40代〜50代（ミドル）', value: 'middle-aged' },
  { label: '60代以上（シニア）', value: 'elderly' },
  { label: '大人（年齢不問）', value: 'adult' },
];

const RACE_OPTIONS = [
  { label: '指定なし', value: '' },
  { label: '人間', value: 'human' },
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
  { label: '指定なし', value: '' },
  { label: '日本人', value: 'Japanese' },
  { label: '東アジア系', value: 'East Asian' },
  { label: '欧米系', value: 'Caucasian' },
  { label: 'ハーフ・ミックス', value: 'mixed ethnicity' },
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
  { label: 'クールビューティー', value: 'cool beauty features' },
  { label: '優しく穏やか', value: 'gentle facial features, warm expression' },
  { label: '知的・上品', value: 'elegant and intelligent look' },
  { label: '元気・親しみやすい', value: 'cheerful and friendly face' },
  { label: 'ミステリアス', value: 'mysterious gaze, alluring atmosphere' },
];

const EYE_SHAPE_OPTIONS = [
  { label: '指定なし', value: '' },
  { label: '切れ長・クール（ツリ目）', value: 'sharp eyes, tsurime' },
  { label: '丸目・ぱっちり', value: 'big round eyes' },
  { label: '垂れ目・優しい目元', value: 'droopy eyes, tareme' },
  { label: 'ジト目・半目', value: 'half-closed eyes, jitome' },
];

const SKIN_TONE_OPTIONS = [
  { label: '指定なし', value: '' },
  { label: '自然な肌質', value: 'natural skin texture' },
  { label: '色白・透き通る肌', value: 'fair skin, pale skin' },
  { label: '健康的な小麦肌', value: 'tanned skin, healthy glow' },
  { label: '褐色肌', value: 'dark skin' },
];

const MAKEUP_OPTIONS = [
  { label: '指定なし', value: '' },
  { label: 'ナチュラルメイク', value: 'natural light makeup' },
  { label: 'すっぴん風', value: 'no makeup, natural face' },
  { label: '赤リップ・華やか', value: 'red lipstick, glamorous makeup' },
  { label: 'ゴシック・ダークメイク', value: 'dark eyeshadow, gothic makeup' },
];

const HAIRSTYLE_OPTIONS = [
  { label: '指定なし', value: '' },
  { label: 'ロングストレート', value: 'long straight hair' },
  { label: 'ロングウェーブ', value: 'long wavy hair' },
  { label: 'セミロング', value: 'medium hair' },
  { label: 'ボブカット', value: 'bob hair' },
  { label: 'ショートヘア', value: 'short hair' },
  { label: 'ウルフカット', value: 'wolf cut hair' },
  { label: 'ポニーテール', value: 'ponytail' },
  { label: 'サイドテール', value: 'side ponytail' },
  { label: 'ツインテール', value: 'twintails' },
  { label: 'ハーフアップ', value: 'half updo' },
  { label: 'お団子ヘア', value: 'hair bun' },
  { label: '三つ編み', value: 'braided hair' },
];

const BANGS_OPTIONS = [
  { label: '指定なし', value: '' },
  { label: 'ぱっつん前髪', value: 'blunt bangs' },
  { label: 'シースルーバング', value: 'see-through bangs' },
  { label: '流し前髪（斜め）', value: 'side-swept bangs' },
  { label: 'センター分け', value: 'parted bangs, center part' },
  { label: 'おでこ出し（前髪なし）', value: 'forehead, hair swept back' },
];

const COLOR_OPTIONS = [
  { label: '指定なし', value: '' },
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

const BUILD_OPTIONS = [
  { label: '指定なし', value: '' },
  { label: 'スリム', value: 'slim build' },
  { label: '標準', value: 'average build' },
  { label: '小柄・華奢', value: 'petite, slender build' },
  { label: '高身長・モデル体型', value: 'tall, model proportions' },
  { label: '曲線美・グラマー', value: 'curvy build' },
  { label: 'アスリート・引き締まった', value: 'athletic build, toned' },
  { label: '筋肉質', value: 'muscular build' },
  { label: 'ぽっちゃり・ふくよか', value: 'plus-size build' },
];

const BUST_SIZE_OPTIONS = [
  { label: '指定なし', value: '' },
  { label: '控えめ（スレンダー）', value: 'small breasts' },
  { label: '標準', value: 'medium breasts' },
  { label: '大きめ（グラマラス）', value: 'large breasts' },
];

const OUTFIT_PRESET_OPTIONS = [
  { label: '指定なし', value: '' },
  { label: 'きれいめカジュアル', value: 'refined modern casual clothes' },
  { label: '白シャツ＋エプロン', value: 'crisp white shirt, dark cafe apron' },
  { label: 'ビジネススーツ', value: 'tailored business suit, blazer' },
  { label: 'ニット＋ロングスカート', value: 'cozy knit sweater, long skirt' },
  { label: 'ストリート・パーカー', value: 'oversized hoodie, streetwear fashion' },
  { label: '和装・着物', value: 'traditional Japanese kimono' },
  { label: 'ファンタジー鎧・マント', value: 'ornate fantasy armor, cape' },
  { label: 'ゴシックドレス', value: 'detailed gothic dress, lace' },
  { label: 'サイバーパンクジャケット', value: 'futuristic techwear jacket' },
];

export default function CharacterBuilder({
  spec,
  onChangeSpec,
  onReset,
  savedCharacters,
  onSaveCharacter,
  onLoadCharacter,
  onDeleteCharacter,
}: CharacterBuilderProps) {
  const [isOpen, setIsOpen] = useState(true);
  const [charName, setCharName] = useState('');
  const [dictOpen, setDictOpen] = useState(false);
  const [dictCategory, setDictCategory] = useState<ItemCategory>('outfit');

  const update = <K extends keyof CharacterSpec>(key: K, value: CharacterSpec[K]) => {
    onChangeSpec({ ...spec, [key]: value });
  };

  const openDict = (cat: ItemCategory) => {
    setDictCategory(cat);
    setDictOpen(true);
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
        <div className="char-title-row">
          <button
            type="button"
            className="btn-mini"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
          >
            {isOpen ? '▼ 閉じる' : '▶ 開く'}
          </button>
          <h3>CharacterBuilder（キャラクター設定）</h3>
        </div>
        <button type="button" className="btn-ghost" onClick={onReset}>
          キャラ項目リセット
        </button>
      </div>

      {isOpen && (
        <div className="char-builder-body">
          <div className="char-subhead">基本・種族・職業・体型</div>
          <div className="char-grid">
            <label>
              性別
              <select value={spec.gender} onChange={(e) => update('gender', e.target.value)}>
                {GENDER_OPTIONS.map((o) => (
                  <option key={o.label} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </label>

            <label>
              年代
              <select value={spec.ageGroup} onChange={(e) => update('ageGroup', e.target.value)}>
                {AGE_OPTIONS.map((o) => (
                  <option key={o.label} value={o.value}>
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
              バストサイズ（体格）
              <select value={spec.bustSize} onChange={(e) => update('bustSize', e.target.value)}>
                {BUST_SIZE_OPTIONS.map((o) => (
                  <option key={o.label} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="char-subhead">顔立ち・目・肌・髪</div>
          <div className="char-grid">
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
              目の形
              <select value={spec.eyeShape} onChange={(e) => update('eyeShape', e.target.value)}>
                {EYE_SHAPE_OPTIONS.map((o) => (
                  <option key={o.label} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </label>

            <label>
              瞳の色
              <select value={spec.eyeColor} onChange={(e) => update('eyeColor', e.target.value)}>
                {COLOR_OPTIONS.map((o) => (
                  <option key={o.label} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </label>

            <label>
              肌色・肌質
              <select value={spec.skinTone} onChange={(e) => update('skinTone', e.target.value)}>
                {SKIN_TONE_OPTIONS.map((o) => (
                  <option key={o.label} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </label>

            <label>
              メイク
              <select value={spec.makeup} onChange={(e) => update('makeup', e.target.value)}>
                {MAKEUP_OPTIONS.map((o) => (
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
                  <option key={o.label} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </label>

            <label>
              前髪
              <select value={spec.bangs} onChange={(e) => update('bangs', e.target.value)}>
                {BANGS_OPTIONS.map((o) => (
                  <option key={o.label} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </label>

            <label>
              髪色
              <select value={spec.hairColor} onChange={(e) => update('hairColor', e.target.value)}>
                {COLOR_OPTIONS.map((o) => (
                  <option key={o.label} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="char-subhead-row">
            <span className="char-subhead">服装・小物・持ち物・固有特徴（複数装備対応）</span>
            <button
              type="button"
              className="btn-mini active-mini"
              onClick={() => openDict('outfit')}
            >
              アイテム辞書を開く
            </button>
          </div>

          <div className="char-grid">
            <label>
              服装スタイル（一括）
              <select
                value={spec.outfitPreset}
                onChange={(e) => update('outfitPreset', e.target.value)}
              >
                {OUTFIT_PRESET_OPTIONS.map((o) => (
                  <option key={o.label} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </label>

            <label>
              <div className="dict-field-head">
                <span>服装アイテム（複数可）</span>
                <button type="button" className="btn-mini" onClick={() => openDict('outfit')}>
                  辞書
                </button>
              </div>
              <input
                type="text"
                value={spec.outfit}
                placeholder="例: trench coat, scarf"
                onChange={(e) => update('outfit', e.target.value)}
              />
            </label>

            <label>
              <div className="dict-field-head">
                <span>靴・足元（単一）</span>
                <button type="button" className="btn-mini" onClick={() => openDict('footwear')}>
                  辞書
                </button>
              </div>
              <input
                type="text"
                value={spec.footwear}
                placeholder="例: leather boots"
                onChange={(e) => update('footwear', e.target.value)}
              />
            </label>

            <label>
              <div className="dict-field-head">
                <span>アクセサリー（複数可）</span>
                <button type="button" className="btn-mini" onClick={() => openDict('accessories')}>
                  辞書
                </button>
              </div>
              <input
                type="text"
                value={spec.accessories}
                placeholder="例: glasses, silver earrings"
                onChange={(e) => update('accessories', e.target.value)}
              />
            </label>

            <label>
              <div className="dict-field-head">
                <span>持ち物（複数可）</span>
                <button type="button" className="btn-mini" onClick={() => openDict('heldItem')}>
                  辞書
                </button>
              </div>
              <input
                type="text"
                value={spec.heldItem}
                placeholder="例: coffee cup, umbrella"
                onChange={(e) => update('heldItem', e.target.value)}
              />
            </label>

            <label>
              <div className="dict-field-head">
                <span>固有特徴（複数可）</span>
                <button type="button" className="btn-mini" onClick={() => openDict('extra')}>
                  辞書
                </button>
              </div>
              <input
                type="text"
                value={spec.extra}
                placeholder="例: mole under eye, freckles"
                onChange={(e) => update('extra', e.target.value)}
              />
            </label>
          </div>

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

      <ItemDictionaryModal
        isOpen={dictOpen}
        initialCategory={dictCategory}
        spec={spec}
        onChangeSpec={onChangeSpec}
        onClose={() => setDictOpen(false)}
      />
    </div>
  );
}