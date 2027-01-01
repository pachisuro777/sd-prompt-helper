import { useEffect } from 'react';

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function HelpModal({ isOpen, onClose }: HelpModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="help-modal-title">
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 id="help-modal-title">SD Prompt Helper 使い方・リファレンス</h2>
          <button type="button" className="btn-ghost" onClick={onClose} aria-label="閉じる">
            ✕
          </button>
        </div>

        <div className="modal-body">
          <section className="help-section">
            <h3>1. WebUI Forge 側の初期設定</h3>
            <p>
              生成前に WebUI Forge 左上の <strong>UI Preset</strong> を使用モデルに合わせて切り替えてください。
            </p>
            <table className="help-table">
              <thead>
                <tr>
                  <th>モデル系統</th>
                  <th>UI Preset</th>
                  <th>標準解像度（正方 / 縦 / 横）</th>
                  <th>CFG / Steps 目安</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>SDXL系</td>
                  <td><code>xl</code></td>
                  <td>1024×1024 / 896×1152 / 1152×896</td>
                  <td>CFG 5〜7.5 / 25〜35</td>
                </tr>
                <tr>
                  <td>SD 1.5系</td>
                  <td><code>sd</code></td>
                  <td>512×512 / 512×768 / 768×512</td>
                  <td>CFG 7〜8.5 / 20〜30</td>
                </tr>
                <tr>
                  <td>FLUX系</td>
                  <td><code>flux</code></td>
                  <td>1024×1024 / 896×1152 / 1152×896</td>
                  <td>CFG 1.0 (Distilled 3.5) / 20〜28</td>
                </tr>
              </tbody>
            </table>
          </section>

          <section className="help-section">
            <h3>2. 重み付け構文 <code>(tag:1.2)</code> の目安</h3>
            <ul>
              <li><strong>1.0</strong>：通常（括弧なしで出力）。</li>
              <li><strong>1.1 〜 1.3</strong>：実用的な強調範囲。反映が弱い要素を押し出したいときに使用します。</li>
              <li><strong>0.7 〜 0.9</strong>：要素の影響を弱めます。</li>
              <li><strong>注意</strong>：1.5 を超えると色が焼ける・構図が崩れる原因になります。また FLUX 系では重み付け構文と Negative Prompt は自動で無効化されます。</li>
            </ul>
          </section>

          <section className="help-section">
            <h3>3. 手動編集・マイプリセット・JSONバックアップ</h3>
            <ul>
              <li><strong>手動編集モード</strong>：出力欄右上のトグルを ON にすると、自動生成された文字列を直接書き換えてコピーできます（サンプルやプリセットを読み込むと自動生成へ戻ります）。</li>
              <li><strong>マイプリセット</strong>：現在の設定はブラウザの <code>localStorage</code> に保存されます。PC 移行やバックアップには「JSON保存 / 読込」を使用してください。</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}