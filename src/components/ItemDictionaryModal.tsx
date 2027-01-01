import { useEffect, useMemo, useState } from 'react';
import {
  ITEM_CATEGORY_META,
  ITEM_DICTIONARY,
  type ItemCategory,
} from '../data/itemDictionary';
import { useScrollLock } from '../hooks/useScrollLock';
import type { CharacterSpec } from '../types/sd';

interface ItemDictionaryModalProps {
  isOpen: boolean;
  initialCategory: ItemCategory;
  spec: CharacterSpec;
  onChangeSpec: (spec: CharacterSpec) => void;
  onClose: () => void;
}

const ALL_CATEGORIES: ItemCategory[] = [
  'outfit',
  'footwear',
  'accessories',
  'heldItem',
  'extra',
];

function splitTags(raw: string): string[] {
  return raw
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

export default function ItemDictionaryModal({
  isOpen,
  initialCategory,
  spec,
  onChangeSpec,
  onClose,
}: ItemDictionaryModalProps) {
  useScrollLock(isOpen);

  const [activeCategory, setActiveCategory] = useState<ItemCategory>(initialCategory);
  const [selectedGenre, setSelectedGenre] = useState<string>('すべて');
  const [query, setQuery] = useState('');
  const [showSelectedOnly, setShowSelectedOnly] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setActiveCategory(initialCategory);
      setSelectedGenre('すべて');
      setQuery('');
      setShowSelectedOnly(false);
    }
  }, [isOpen, initialCategory]);

  const categoryItems = useMemo(
    () => ITEM_DICTIONARY.filter((item) => item.category === activeCategory),
    [activeCategory]
  );

  const genres = useMemo(() => {
    const set = new Set(categoryItems.map((i) => i.genre));
    return ['すべて', ...Array.from(set)];
  }, [categoryItems]);

  const currentTokens = useMemo(
    () => splitTags(spec[activeCategory]),
    [spec, activeCategory]
  );

  const currentLowerSet = useMemo(
    () => new Set(currentTokens.map((t) => t.toLowerCase())),
    [currentTokens]
  );

  const totalSelectedCount = useMemo(
    () => ALL_CATEGORIES.reduce((sum, cat) => sum + splitTags(spec[cat]).length, 0),
    [spec]
  );

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return categoryItems.filter((item) => {
      if (showSelectedOnly && !currentLowerSet.has(item.tag.toLowerCase())) {
        return false;
      }
      if (selectedGenre !== 'すべて' && item.genre !== selectedGenre) return false;
      if (!q) return true;
      return (
        item.label.toLowerCase().includes(q) ||
        item.tag.toLowerCase().includes(q) ||
        item.genre.toLowerCase().includes(q) ||
        (item.keywords?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [categoryItems, selectedGenre, query, showSelectedOnly, currentLowerSet]);

  if (!isOpen) return null;

  const meta = ITEM_CATEGORY_META[activeCategory];

  const handleToggleItem = (tag: string) => {
    if (!meta.multiple) {
      const nextValue =
        spec[activeCategory].trim().toLowerCase() === tag.toLowerCase() ? '' : tag;
      onChangeSpec({ ...spec, [activeCategory]: nextValue });
      return;
    }

    const exists = currentLowerSet.has(tag.toLowerCase());
    const nextTokens = exists
      ? currentTokens.filter((t) => t.toLowerCase() !== tag.toLowerCase())
      : [...currentTokens, tag];

    onChangeSpec({ ...spec, [activeCategory]: nextTokens.join(', ') });
  };

  const handleClearCategory = () => {
    onChangeSpec({ ...spec, [activeCategory]: '' });
  };

  const handleClearAllCategories = () => {
    onChangeSpec({
      ...spec,
      outfit: '',
      footwear: '',
      accessories: '',
      heldItem: '',
      extra: '',
    });
    setShowSelectedOnly(false);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content dict-modal" onClick={(e) => e.stopPropagation()}>
        <div className="panel-head">
          <h2>アイテム辞書（服装・小物・特徴）</h2>
          <div className="preset-item-actions">
            {totalSelectedCount > 0 && (
              <button
                type="button"
                className="btn-mini btn-danger"
                onClick={handleClearAllCategories}
              >
                全カテゴリ一括クリア ({totalSelectedCount})
              </button>
            )}
            <button type="button" className="btn-ghost" onClick={onClose}>
              ✕ 閉じる
            </button>
          </div>
        </div>

        {/* カテゴリタブ */}
        <div className="dict-tabs">
          {ALL_CATEGORIES.map((cat) => {
            const count = splitTags(spec[cat]).length;
            return (
              <button
                key={cat}
                type="button"
                className={activeCategory === cat ? 'btn-tab active' : 'btn-tab'}
                onClick={() => {
                  setActiveCategory(cat);
                  setSelectedGenre('すべて');
                  setQuery('');
                }}
              >
                {ITEM_CATEGORY_META[cat].label}
                {count > 0 && <span className="dict-count-badge">{count}</span>}
              </button>
            );
          })}
        </div>

        <p className="dict-desc">{meta.description}</p>

        {/* 検索バー・選択中フィルタ・カテゴリクリア */}
        <div className="dict-filter-bar">
          <input
            type="text"
            className="dict-search-input"
            placeholder="日本語または英語で検索（例: コート, glasses, ほくろ）"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            type="button"
            className={showSelectedOnly ? 'btn-mini active-mini' : 'btn-mini'}
            onClick={() => setShowSelectedOnly((prev) => !prev)}
          >
            選択中のみ表示
          </button>
          {currentTokens.length > 0 && (
            <button type="button" className="btn-mini btn-danger" onClick={handleClearCategory}>
              この項目をクリア
            </button>
          )}
        </div>

        <div className="dict-genre-row">
          {genres.map((g) => (
            <button
              key={g}
              type="button"
              className={selectedGenre === g ? 'btn-mini active-mini' : 'btn-mini'}
              onClick={() => setSelectedGenre(g)}
            >
              {g}
            </button>
          ))}
        </div>

        {/* 現在の選択内容 */}
        <div className="dict-current-bar">
          <span className="dict-current-label">選択中:</span>
          {currentTokens.length === 0 ? (
            <span className="dict-empty-note">指定なし</span>
          ) : (
            <div className="dict-selected-chips">
              {currentTokens.map((t) => (
                <button
                  key={t}
                  type="button"
                  className="tag-chip active"
                  title="クリックで解除"
                  onClick={() => handleToggleItem(t)}
                >
                  {t} ×
                </button>
              ))}
            </div>
          )}
        </div>

        {/* アイテム一覧 */}
        <div className="dict-item-grid">
          {filteredItems.length === 0 ? (
            <p className="dict-empty-note">
              {showSelectedOnly
                ? 'このカテゴリで辞書から選択中のアイテムはありません。'
                : '該当するアイテムがありません。'}
            </p>
          ) : (
            filteredItems.map((item) => {
              const isSelected = currentLowerSet.has(item.tag.toLowerCase());
              return (
                <button
                  key={item.id}
                  type="button"
                  className={isSelected ? 'dict-item-btn active' : 'dict-item-btn'}
                  onClick={() => handleToggleItem(item.tag)}
                >
                  <span className="dict-item-label">{item.label}</span>
                  <span className="dict-item-tag">{item.tag}</span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}