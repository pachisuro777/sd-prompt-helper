import { useScrollLock } from '../hooks/useScrollLock';

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function HelpModal({ isOpen, onClose }: HelpModalProps) {
  useScrollLock(isOpen);

  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="panel-head">
          <h2>SD Prompt Helper の使い方</h2>
          <button type="button" className="btn-ghost" onClick={onClose}>
            ✕ 閉じる
          </button>
        </div>

        <div className="help-body">
          <section>
            <h3>1. 基本の操作フロー</h3>
            <ol>
              <li>
                上部の <strong>モデル系統</strong>（SDXL / Pony / SD1.5 / FLUX）と{' '}
                <strong>生成スタイル</strong>（実写 / アニメ）を選択します。
              </li>
              <li>
                <strong>CharacterBuilder（キャラクター設定）</strong>で人物の属性を、
                <strong>シーン・構図タグ</strong>で表情・ポーズ・背景・照明・カメラを選択します（初期状態はすべて「指定なし」です）。
              </li>
              <li>
                右カラムに出力された Positive / Negative Prompt をコピーし、Stable Diffusion WebUI Forge へ貼り付けます。
              </li>
            </ol>
          </section>

          <section>
            <h3>2. モデル系統ごとの自動分岐</h3>
            <ul>
              <li>
                <strong>SDXL / SD1.5</strong>：標準タグ形式（カンマ区切り）と重み構文{' '}
                <code>(tag:1.2)</code> に対応します。
              </li>
              <li>
                <strong>Pony / Illustrious</strong>：品質タグに <code>score_9</code> 等を自動付与します（Illustrious 系で不要な場合は「品質・スタイル導入タグ」を OFF にしてください）。
              </li>
              <li>
                <strong>FLUX</strong>：自然言語ベースで文章化し、無効となる Negative Prompt や重み構文を自動で除外します。
              </li>
            </ul>
          </section>

          <section>
            <h3>3. タグ最適化・年代・画風メタタグ（FLUX以外）</h3>
            <ul>
              <li>
                <strong>タグ最適化モード</strong>：Danbooru 準拠、または獣人・ケモノ系向けの e621 準拠へ表現を自動変換します。選択時は定番タグのワンクリック追記欄が表示されます。
              </li>
              <li>
                <strong>年代・画風メタタグ</strong>：<code>newest</code> / <code>year 2024</code> や{' '}
                <code>official art</code> / <code>painterly</code> など、アニメ系モデルの絵柄制御タグを付与できます。
              </li>
            </ul>
          </section>

          <section>
            <h3>4. キャラクター設定・アイテム辞書・シーンタグ・ツール</h3>
            <ul>
              <li>
                <strong>キャラクター設定</strong>：入力した項目のみ常時反映されます。風景のみ（人物なし）を生成したい場合は「キャラ項目リセット」で全項目を未選択にし、背景カテゴリの「風景のみ（人物なし）」を選んでください。作成した人物は「キャラ保存」で再利用できます。
              </li>
              <li>
                <strong>アイテム辞書モーダル（5カテゴリ対応）</strong>：服装・靴・アクセサリー・持ち物・固有特徴（ほくろ・そばかす・傷跡・タトゥー等）の各欄にある「辞書」ボタンから開けます。日本語・英語でのキーワード検索とジャンル絞り込みに対応しており、クリックで複数装備（重ね着や小物併用）が可能です（靴・足元のみ破綻防止のため単一選択です）。選択中チップのクリックで個別に解除できます。
              </li>
              <li>
                <strong>カラー・順番＆重み・LoRA</strong>：英語色名の追記、選択中シーンタグの優先順位（↑↓）と重み調整、<code>&lt;lora:名前:重み&gt;</code> とトリガーワードの管理が可能です。
              </li>
              <li>
                <strong>自由追記と翻訳</strong>：日本語を入力した状態で「Google翻訳 ↗」「DeepL ↗」を押すと、翻訳画面を別タブで開けます。
              </li>
            </ul>
          </section>

          <section>
            <h3>5. 出力パネル・PNG Info・プリセット管理</h3>
            <ul>
              <li>
                <strong>概算トークン数カウンター</strong>：CLIP 系モデルでは 75 トークン（1チャンク）を目安として表示します（LoRA 構文は除外）。
              </li>
              <li>
                <strong>PNG Info 逆引き読込</strong>：WebUI Forge / A1111 で生成した PNG 画像をドロップすると、埋め込まれた Positive / Negative / 生成パラメータを抽出し、手動編集欄へ反映できます。
              </li>
              <li>
                <strong>マイプリセット / JSON入出力</strong>：モデル・キャラ設定・シーンタグ・LoRA をまとめてブラウザへ保存し、JSON ファイルでバックアップ・移行できます。
              </li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}