export type ItemCategory = 'outfit' | 'footwear' | 'accessories' | 'heldItem' | 'extra';

export interface DictionaryItem {
  id: string;
  label: string;
  tag: string;
  category: ItemCategory;
  genre: string;
  keywords?: string;
}

export const ITEM_CATEGORY_META: Record<
  ItemCategory,
  { label: string; multiple: boolean; description: string }
> = {
  outfit: {
    label: '服装',
    multiple: true,
    description: 'トップス・ボトムス・アウター等を複数組み合わせて重ね着できます',
  },
  footwear: {
    label: '靴・足元',
    multiple: false,
    description: '破綻防止のため単一選択（クリックで入れ替え）です',
  },
  accessories: {
    label: 'アクセサリー',
    multiple: true,
    description: '眼鏡・帽子・装飾品などを複数装備できます',
  },
  heldItem: {
    label: '持ち物',
    multiple: true,
    description: '手に持つ小道具や武器・日用品を複数指定できます',
  },
  extra: {
    label: '固有特徴',
    multiple: true,
    description: 'ほくろ・そばかす・傷跡・タトゥーなどの身体的特徴を複数指定できます',
  },
};

export const ITEM_DICTIONARY: DictionaryItem[] = [
  // ================= 服装 (outfit) =================
  // 現代・カジュアル（トップス・ボトムス・ワンピ）
  { id: 'out_tshirt', label: 'Tシャツ', tag: 't-shirt', category: 'outfit', genre: '現代・カジュアル', keywords: '半袖 カットソー' },
  { id: 'out_shirt', label: '白シャツ', tag: 'white collared shirt', category: 'outfit', genre: '現代・カジュアル', keywords: 'ワイシャツ ボタンダウン' },
  { id: 'out_blouse', label: 'ブラウス', tag: 'blouse', category: 'outfit', genre: '現代・カジュアル', keywords: 'フリル シャツ' },
  { id: 'out_offshoulder', label: 'オフショルダー', tag: 'off-shoulder top', category: 'outfit', genre: '現代・カジュアル', keywords: '肩出し 夏服' },
  { id: 'out_camisole', label: 'キャミソール', tag: 'camisole', category: 'outfit', genre: '現代・カジュアル', keywords: 'インナー 夏服' },
  { id: 'out_polo', label: 'ポロシャツ', tag: 'polo shirt', category: 'outfit', genre: '現代・カジュアル', keywords: '半袖 スポーツ' },
  { id: 'out_knit', label: 'ニットセーター', tag: 'knit sweater', category: 'outfit', genre: '現代・カジュアル', keywords: '冬服 秋冬' },
  { id: 'out_turtleneck', label: 'タートルネック', tag: 'turtleneck sweater', category: 'outfit', genre: '現代・カジュアル', keywords: 'ハイネック ニット' },
  { id: 'out_cardigan', label: 'カーディガン', tag: 'cardigan', category: 'outfit', genre: '現代・カジュアル', keywords: '羽織り ニット' },
  { id: 'out_hoodie', label: 'パーカー（フーディ）', tag: 'hoodie', category: 'outfit', genre: '現代・カジュアル', keywords: 'スウェット ストリート' },
  { id: 'out_track_jacket', label: 'ジャージ（トラックジャケット）', tag: 'track jacket', category: 'outfit', genre: '現代・カジュアル', keywords: 'スポーツ 部屋着' },
  { id: 'out_jeans', label: 'デニム・ジーンズ', tag: 'denim jeans', category: 'outfit', genre: '現代・カジュアル', keywords: 'ズボン パンツ' },
  { id: 'out_wide_pants', label: 'ワイドパンツ', tag: 'wide-leg pants', category: 'outfit', genre: '現代・カジュアル', keywords: 'ズボン ゆったり' },
  { id: 'out_chinos', label: 'チノパン', tag: 'chino pants', category: 'outfit', genre: '現代・カジュアル', keywords: 'ズボン ベージュ' },
  { id: 'out_shorts', label: 'ショートパンツ', tag: 'denim shorts', category: 'outfit', genre: '現代・カジュアル', keywords: '短パン ショーパン' },
  { id: 'out_overalls', label: 'オーバーオール・サロペット', tag: 'denim overalls', category: 'outfit', genre: '現代・カジュアル', keywords: 'つなぎ' },
  { id: 'out_pleated_skirt', label: 'プリーツスカート', tag: 'pleated skirt', category: 'outfit', genre: '現代・カジュアル', keywords: 'ひだスカート' },
  { id: 'out_mini_skirt', label: 'ミニスカート', tag: 'miniskirt', category: 'outfit', genre: '現代・カジュアル', keywords: '短いスカート' },
  { id: 'out_pencil_skirt', label: 'タイトスカート', tag: 'pencil skirt', category: 'outfit', genre: '現代・カジュアル', keywords: 'オフィス きれいめ' },
  { id: 'out_long_skirt', label: 'ロングスカート', tag: 'long skirt', category: 'outfit', genre: '現代・カジュアル', keywords: 'マキシスカート' },
  { id: 'out_onepiece', label: 'ワンピース（夏向け）', tag: 'sundress', category: 'outfit', genre: '現代・カジュアル', keywords: 'サマードレス' },
  { id: 'out_knit_dress', label: 'ニットワンピース', tag: 'sweater dress', category: 'outfit', genre: '現代・カジュアル', keywords: '秋冬 ワンピ' },

  // アウター・防寒
  { id: 'out_trench', label: 'トレンチコート', tag: 'trench coat', category: 'outfit', genre: 'アウター・防寒', keywords: '春 秋 コート' },
  { id: 'out_chester', label: 'チェスターコート', tag: 'wool overcoat', category: 'outfit', genre: 'アウター・防寒', keywords: 'ロングコート 冬' },
  { id: 'out_peacoat', label: 'ピーコート', tag: 'peacoat', category: 'outfit', genre: 'アウター・防寒', keywords: 'Pコート 冬' },
  { id: 'out_duffle', label: 'ダッフルコート', tag: 'duffle coat', category: 'outfit', genre: 'アウター・防寒', keywords: 'トグル 冬' },
  { id: 'out_denim_jacket', label: 'デニムジャケット', tag: 'denim jacket', category: 'outfit', genre: 'アウター・防寒', keywords: 'Gジャン' },
  { id: 'out_leather_jacket', label: 'レザージャケット', tag: 'leather jacket', category: 'outfit', genre: 'アウター・防寒', keywords: 'ライダース 革ジャン' },
  { id: 'out_bomber', label: 'MA-1・ボマージャケット', tag: 'bomber jacket', category: 'outfit', genre: 'アウター・防寒', keywords: 'ブルゾン ミリタリー' },
  { id: 'out_down_jacket', label: 'ダウンジャケット', tag: 'puffer jacket', category: 'outfit', genre: 'アウター・防寒', keywords: '防寒 冬' },
  { id: 'out_fur_coat', label: 'ファーコート', tag: 'fur-trimmed coat', category: 'outfit', genre: 'アウター・防寒', keywords: '毛皮 冬' },
  { id: 'out_scarf', label: 'マフラー・スカーフ', tag: 'scarf', category: 'outfit', genre: 'アウター・防寒', keywords: '首巻き 防寒' },

  // 制服・ビジネス・フォーマル
  { id: 'out_blazer', label: 'ブレザー制服', tag: 'school blazer, necktie', category: 'outfit', genre: '制服・ビジネス', keywords: '学生服 高校生' },
  { id: 'out_blazer_plaid', label: 'ブレザー＋チェック柄スカート', tag: 'school blazer, plaid skirt', category: 'outfit', genre: '制服・ビジネス', keywords: '女子高生 制服' },
  { id: 'out_sailor', label: 'セーラー服', tag: 'sailor uniform', category: 'outfit', genre: '制服・ビジネス', keywords: '学生服 制服' },
  { id: 'out_gakuran', label: '学ラン（詰襟）', tag: 'gakuran, black school uniform', category: 'outfit', genre: '制服・ビジネス', keywords: '男子学生 制服' },
  { id: 'out_sweater_vest', label: 'シャツ＋ニットベスト', tag: 'white shirt, knit vest', category: 'outfit', genre: '制服・ビジネス', keywords: 'スクールベスト' },
  { id: 'out_suit', label: 'ビジネススーツ', tag: 'tailored business suit', category: 'outfit', genre: '制服・ビジネス', keywords: '会社員 フォーマル' },
  { id: 'out_tuxedo', label: 'タキシード', tag: 'tuxedo, bow tie', category: 'outfit', genre: '制服・ビジネス', keywords: '礼服 フォーマル' },
  { id: 'out_apron', label: 'カフェエプロン', tag: 'cafe apron', category: 'outfit', genre: '制服・ビジネス', keywords: '店員 バリスタ' },
  { id: 'out_labcoat', label: '白衣', tag: 'white lab coat', category: 'outfit', genre: '制服・ビジネス', keywords: '医師 研究者 科学者' },
  { id: 'out_nurse', label: 'ナース服（看護師）', tag: 'nurse uniform', category: 'outfit', genre: '制服・ビジネス', keywords: '医療 病院' },
  { id: 'out_evening_dress', label: 'イブニングドレス', tag: 'elegant evening dress', category: 'outfit', genre: '制服・ビジネス', keywords: 'パーティードレス フォーマル' },

  // 和装
  { id: 'out_kimono', label: '着物', tag: 'traditional Japanese kimono', category: 'outfit', genre: '和装', keywords: '和服' },
  { id: 'out_furisode', label: '振袖（ふりそで）', tag: 'ornate furisode kimono, floral pattern', category: 'outfit', genre: '和装', keywords: '成人式 華やか' },
  { id: 'out_yukata', label: '浴衣（ゆかた）', tag: 'yukata', category: 'outfit', genre: '和装', keywords: '夏祭り 花火' },
  { id: 'out_hakama', label: '袴（はかま）', tag: 'hakama', category: 'outfit', genre: '和装', keywords: '大正ロマン 卒業式' },
  { id: 'out_haori', label: '羽織（はおり）', tag: 'haori', category: 'outfit', genre: '和装', keywords: '羽織り 和服' },
  { id: 'out_miko', label: '巫女装束', tag: 'miko outfit, white kosode, red hakama', category: 'outfit', genre: '和装', keywords: '神社 巫女服' },
  { id: 'out_jinbei', label: '甚平（じんべい）', tag: 'jinbei', category: 'outfit', genre: '和装', keywords: '夏 和装' },
  { id: 'out_happi', label: '法被（はっぴ）', tag: 'happi coat', category: 'outfit', genre: '和装', keywords: '祭り' },
  { id: 'out_shinobi', label: '忍装束（忍者・くノ一）', tag: 'shinobi outfit, ninja attire', category: 'outfit', genre: '和装', keywords: '和風ファンタジー' },

  // ファンタジー・SF・ゴシック
  { id: 'out_plate_armor', label: 'プレートアーマー（騎士鎧）', tag: 'ornate plate armor', category: 'outfit', genre: 'ファンタジー・SF', keywords: '甲冑 騎士' },
  { id: 'out_leather_armor', label: 'レザーアーマー（軽鎧）', tag: 'leather armor, adventurer outfit', category: 'outfit', genre: 'ファンタジー・SF', keywords: '冒険者 盗賊 弓兵' },
  { id: 'out_cape', label: 'マント・ケープ', tag: 'flowing cape', category: 'outfit', genre: 'ファンタジー・SF', keywords: 'クローク 旅人' },
  { id: 'out_mage_robe', label: '魔法使いのローブ', tag: 'wizard robe', category: 'outfit', genre: 'ファンタジー・SF', keywords: '魔女 魔導士' },
  { id: 'out_cleric', label: '聖職者・シスター服', tag: 'nun habit, cleric robe', category: 'outfit', genre: 'ファンタジー・SF', keywords: '修道女 僧侶' },
  { id: 'out_noble_dress', label: '貴族ドレス・宮廷服', tag: 'ornate Victorian noble dress', category: 'outfit', genre: 'ファンタジー・SF', keywords: '中世 姫 令嬢' },
  { id: 'out_military_coat', label: '軍服・ロングコート', tag: 'military uniform, ornate long coat', category: 'outfit', genre: 'ファンタジー・SF', keywords: '将校 指揮官' },
  { id: 'out_steampunk', label: 'スチームパンク衣装', tag: 'steampunk outfit, corset, brass gears', category: 'outfit', genre: 'ファンタジー・SF', keywords: '歯車 蒸気' },
  { id: 'out_gothic', label: 'ゴシックロリータ', tag: 'gothic lolita dress, lace', category: 'outfit', genre: 'ファンタジー・SF', keywords: 'ゴスロリ フリル' },
  { id: 'out_maid', label: 'メイド服', tag: 'maid dress, frilled apron', category: 'outfit', genre: 'ファンタジー・SF', keywords: 'メイド' },
  { id: 'out_techwear', label: 'サイバーパンク・テックウェア', tag: 'futuristic techwear jacket', category: 'outfit', genre: 'ファンタジー・SF', keywords: '近未来 ストリート' },
  { id: 'out_bodysuit', label: 'SFボディスーツ', tag: 'sci-fi bodysuit', category: 'outfit', genre: 'ファンタジー・SF', keywords: 'パイロットスーツ 近未来' },

  // ================= 靴・足元 (footwear / 単一選択) =================
  { id: 'fw_sneakers', label: 'スニーカー', tag: 'sneakers', category: 'footwear', genre: 'カジュアル', keywords: '運動靴' },
  { id: 'fw_platform_sneakers', label: '厚底スニーカー', tag: 'platform sneakers', category: 'footwear', genre: 'カジュアル', keywords: 'ストリート' },
  { id: 'fw_canvas', label: 'キャンバスシューズ', tag: 'canvas shoes', category: 'footwear', genre: 'カジュアル', keywords: 'スニーカー' },
  { id: 'fw_sandals', label: 'サンダル', tag: 'sandals', category: 'footwear', genre: 'カジュアル', keywords: '夏' },
  { id: 'fw_loafers', label: 'ローファー', tag: 'leather loafers', category: 'footwear', genre: 'フォーマル・制服', keywords: '学生靴' },
  { id: 'fw_heels', label: 'ハイヒール・パンプス', tag: 'high heels', category: 'footwear', genre: 'フォーマル・制服', keywords: 'パンプス' },
  { id: 'fw_ballet', label: 'バレエシューズ（フラット）', tag: 'ballet flats', category: 'footwear', genre: 'フォーマル・制服', keywords: 'ぺたんこ靴' },
  { id: 'fw_dress_shoes', label: '革靴（ドレスシューズ）', tag: 'leather dress shoes', category: 'footwear', genre: 'フォーマル・制服', keywords: 'ビジネス' },
  { id: 'fw_short_boots', label: 'ショートブーツ', tag: 'ankle leather boots', category: 'footwear', genre: 'ブーツ・特殊', keywords: 'アンクルブーツ' },
  { id: 'fw_long_boots', label: 'ロングブーツ', tag: 'knee-high leather boots', category: 'footwear', genre: 'ブーツ・特殊', keywords: 'ニーハイブーツ' },
  { id: 'fw_laceup_boots', label: '編み上げブーツ', tag: 'lace-up leather boots', category: 'footwear', genre: 'ブーツ・特殊', keywords: '大正ロマン 袴' },
  { id: 'fw_combat_boots', label: 'コンバットブーツ', tag: 'combat boots', category: 'footwear', genre: 'ブーツ・特殊', keywords: 'ミリタリー' },
  { id: 'fw_geta', label: '下駄（げた）', tag: 'traditional wooden geta', category: 'footwear', genre: '和装・ファンタジー', keywords: '浴衣 和装' },
  { id: 'fw_zori', label: '草履（ぞうり）＋足袋', tag: 'zori sandals, white tabi socks', category: 'footwear', genre: '和装・ファンタジー', keywords: '着物 巫女' },
  { id: 'fw_jikatabi', label: '地下足袋（じかたび）', tag: 'black jika-tabi boots', category: 'footwear', genre: '和装・ファンタジー', keywords: '忍者 祭り' },
  { id: 'fw_greaves', label: '金属グリーヴ（鎧靴）', tag: 'armored metal greaves', category: 'footwear', genre: '和装・ファンタジー', keywords: '騎士 鎧' },
  { id: 'fw_barefoot', label: '裸足', tag: 'barefoot', category: 'footwear', genre: '和装・ファンタジー', keywords: '素足' },

  // ================= アクセサリー (accessories) =================
  // 顔・頭部
  { id: 'acc_glasses', label: '眼鏡（メガネ）', tag: 'glasses', category: 'accessories', genre: '顔・頭部', keywords: 'めがね' },
  { id: 'acc_round_glasses', label: '丸眼鏡', tag: 'round glasses', category: 'accessories', genre: '顔・頭部', keywords: 'レトロ メガネ' },
  { id: 'acc_under_rim', label: 'アンダーリム眼鏡', tag: 'under-rim eyewear', category: 'accessories', genre: '顔・頭部', keywords: '下フレーム メガネ' },
  { id: 'acc_monocle', label: '片眼鏡（モノクル）', tag: 'monocle', category: 'accessories', genre: '顔・頭部', keywords: '貴族 スチームパンク' },
  { id: 'acc_sunglasses', label: 'サングラス', tag: 'sunglasses', category: 'accessories', genre: '顔・頭部', keywords: 'グラサン' },
  { id: 'acc_beret', label: 'ベレー帽', tag: 'beret', category: 'accessories', genre: '顔・頭部', keywords: '帽子' },
  { id: 'acc_cap', label: 'キャップ（野球帽）', tag: 'baseball cap', category: 'accessories', genre: '顔・頭部', keywords: '帽子 カジュアル' },
  { id: 'acc_knit_hat', label: 'ニット帽', tag: 'beanie hat', category: 'accessories', genre: '顔・頭部', keywords: 'ビーニー 冬' },
  { id: 'acc_straw_hat', label: '麦わら帽子', tag: 'straw hat', category: 'accessories', genre: '顔・頭部', keywords: '夏 帽子' },
  { id: 'acc_witch_hat', label: '魔女帽子', tag: 'witch hat', category: 'accessories', genre: '顔・頭部', keywords: 'とんがり帽子 ファンタジー' },
  { id: 'acc_kanzashi', label: '簪（かんざし）・花髪飾り', tag: 'floral kanzashi hair ornament', category: 'accessories', genre: '顔・頭部', keywords: '和装 着物 髪飾り' },
  { id: 'acc_fox_mask', label: '狐面（頭横掛け）', tag: 'fox mask worn on side of head', category: 'accessories', genre: '顔・頭部', keywords: 'お面 和装 祭り' },
  { id: 'acc_flower_crown', label: '花冠（はなかんむり）', tag: 'flower crown', category: 'accessories', genre: '顔・頭部', keywords: 'エルフ ファンタジー' },
  { id: 'acc_ribbon', label: 'ヘアリボン', tag: 'hair ribbon', category: 'accessories', genre: '顔・頭部', keywords: '髪飾り' },
  { id: 'acc_hairpin', label: 'ヘアピン・髪留め', tag: 'hairpin', category: 'accessories', genre: '顔・頭部', keywords: '髪飾り' },
  { id: 'acc_headband', label: 'カチューシャ', tag: 'hairband', category: 'accessories', genre: '顔・頭部', keywords: 'ヘッドバンド' },
  { id: 'acc_tiara', label: 'ティアラ・サークレット', tag: 'silver tiara', category: 'accessories', genre: '顔・頭部', keywords: '王冠 姫' },
  { id: 'acc_veil', label: 'ベール（ヴェール）', tag: 'sheer veil', category: 'accessories', genre: '顔・頭部', keywords: '花嫁 神秘的' },

  // 耳・首・手元
  { id: 'acc_earrings', label: 'イヤリング・ピアス', tag: 'silver earrings', category: 'accessories', genre: '耳・首・手元', keywords: '耳飾り' },
  { id: 'acc_hoop_earrings', label: 'フープピアス', tag: 'gold hoop earrings', category: 'accessories', genre: '耳・首・手元', keywords: 'リングピアス' },
  { id: 'acc_necklace', label: 'ネックレス', tag: 'delicate necklace', category: 'accessories', genre: '耳・首・手元', keywords: 'ペンダント' },
  { id: 'acc_pearl', label: 'パールネックレス', tag: 'pearl necklace', category: 'accessories', genre: '耳・首・手元', keywords: '真珠 フォーマル' },
  { id: 'acc_choker', label: 'チョーカー', tag: 'black choker', category: 'accessories', genre: '耳・首・手元', keywords: '首輪 ゴシック' },
  { id: 'acc_headphones', label: '首掛けヘッドホン', tag: 'headphones around neck', category: 'accessories', genre: '耳・首・手元', keywords: '音楽 ストリート' },
  { id: 'acc_watch', label: '腕時計', tag: 'wristwatch', category: 'accessories', genre: '耳・首・手元', keywords: '時計 ビジネス' },
  { id: 'acc_bracelet', label: 'ブレスレット', tag: 'bracelet', category: 'accessories', genre: '耳・首・手元', keywords: '腕輪' },
  { id: 'acc_gloves', label: '革手袋（レザーグローブ）', tag: 'leather gloves', category: 'accessories', genre: '耳・首・手元', keywords: 'グローブ' },
  { id: 'acc_lace_gloves', label: 'レース手袋', tag: 'lace gloves', category: 'accessories', genre: '耳・首・手元', keywords: 'ゴシック ドレス' },
  { id: 'acc_fingerless', label: '指抜きグローブ', tag: 'fingerless gloves', category: 'accessories', genre: '耳・首・手元', keywords: 'ストリート 冒険者' },
  { id: 'acc_gauntlets', label: '籠手（ガントレット）', tag: 'armored gauntlets', category: 'accessories', genre: '耳・首・手元', keywords: '鎧 騎士' },

  // バッグ・携帯
  { id: 'acc_shoulder_bag', label: 'ショルダーバッグ', tag: 'shoulder bag', category: 'accessories', genre: 'バッグ・携帯', keywords: '鞄 かばん' },
  { id: 'acc_backpack', label: 'リュックサック', tag: 'backpack', category: 'accessories', genre: 'バッグ・携帯', keywords: 'バックパック' },
  { id: 'acc_tote', label: 'トートバッグ', tag: 'canvas tote bag', category: 'accessories', genre: 'バッグ・携帯', keywords: 'エコバッグ' },
  { id: 'acc_handbag', label: 'ハンドバッグ', tag: 'leather handbag', category: 'accessories', genre: 'バッグ・携帯', keywords: 'きれいめ 鞄' },
  { id: 'acc_kinchaku', label: '巾着袋（和装バッグ）', tag: 'traditional Japanese drawstring pouch', category: 'accessories', genre: 'バッグ・携帯', keywords: '浴衣 着物' },
  { id: 'acc_belt_pouch', label: '腰ポーチ・ベルトポーチ', tag: 'leather belt pouch', category: 'accessories', genre: 'バッグ・携帯', keywords: '冒険者 ファンタジー' },

  // ================= 持ち物 (heldItem) =================
  // 日常・現代
  { id: 'held_coffee', label: 'コーヒーカップ', tag: 'coffee cup', category: 'heldItem', genre: '日常・現代', keywords: 'カフェ 飲み物' },
  { id: 'held_phone', label: 'スマートフォン', tag: 'smartphone', category: 'heldItem', genre: '日常・現代', keywords: 'スマホ 携帯' },
  { id: 'held_book', label: '本・小説', tag: 'open book', category: 'heldItem', genre: '日常・現代', keywords: '読書' },
  { id: 'held_camera', label: '一眼レフカメラ', tag: 'DSLR camera', category: 'heldItem', genre: '日常・現代', keywords: '写真' },
  { id: 'held_laptop', label: 'ノートパソコン', tag: 'laptop', category: 'heldItem', genre: '日常・現代', keywords: 'PC 仕事' },
  { id: 'held_umbrella', label: '傘（ビニール・洋傘）', tag: 'umbrella', category: 'heldItem', genre: '日常・現代', keywords: '雨' },
  { id: 'held_parasol', label: '日傘（レースパラソル）', tag: 'lace parasol', category: 'heldItem', genre: '日常・現代', keywords: '夏 ゴシック' },
  { id: 'held_bouquet', label: '花束', tag: 'flower bouquet', category: 'heldItem', genre: '日常・現代', keywords: 'バラ 花' },
  { id: 'held_shopping', label: 'ショッピングバッグ（紙袋）', tag: 'paper shopping bag', category: 'heldItem', genre: '日常・現代', keywords: '買い物' },
  { id: 'held_guitar', label: 'アコースティックギター', tag: 'acoustic guitar', category: 'heldItem', genre: '日常・現代', keywords: '楽器 音楽' },
  { id: 'held_violin', label: 'バイオリン', tag: 'violin', category: 'heldItem', genre: '日常・現代', keywords: '楽器 クラシック' },

  // 和装・伝統
  { id: 'held_wagasa', label: '和傘（番傘）', tag: 'traditional Japanese paper umbrella', category: 'heldItem', genre: '和装・伝統', keywords: '着物 雨 和風' },
  { id: 'held_fan', label: '扇子（せんす）', tag: 'folding fan', category: 'heldItem', genre: '和装・伝統', keywords: '和装 夏' },
  { id: 'held_uchiwa', label: '団扇（うちわ）', tag: 'Japanese round uchiwa fan', category: 'heldItem', genre: '和装・伝統', keywords: '浴衣 夏祭り' },
  { id: 'held_chochin', label: '提灯（ちょうちん）', tag: 'glowing Japanese paper lantern', category: 'heldItem', genre: '和装・伝統', keywords: '夜 祭り 和風' },
  { id: 'held_katana', label: '日本刀（カタナ）', tag: 'katana', category: 'heldItem', genre: '和装・伝統', keywords: '侍 剣 武器' },
  { id: 'held_scroll', label: '巻物（まきもの）', tag: 'ancient scroll', category: 'heldItem', genre: '和装・伝統', keywords: '忍者 術' },

  // ファンタジー・武器
  { id: 'held_sword', label: '片手剣・ロングソード', tag: 'longsword', category: 'heldItem', genre: 'ファンタジー・武器', keywords: '騎士 剣' },
  { id: 'held_greatsword', label: '大剣（グレートソード）', tag: 'ornate greatsword', category: 'heldItem', genre: 'ファンタジー・武器', keywords: '両手剣 武器' },
  { id: 'held_dagger', label: '短剣（ダガー）', tag: 'dagger', category: 'heldItem', genre: 'ファンタジー・武器', keywords: 'ナイフ 盗賊' },
  { id: 'held_spear', label: '槍（スピア）', tag: 'spear', category: 'heldItem', genre: 'ファンタジー・武器', keywords: '長柄 武器' },
  { id: 'held_shield', label: '盾（シールド）', tag: 'ornate knight shield', category: 'heldItem', genre: 'ファンタジー・武器', keywords: '防具 騎士' },
  { id: 'held_bow', label: '弓', tag: 'wooden bow', category: 'heldItem', genre: 'ファンタジー・武器', keywords: '弓矢 エルフ' },
  { id: 'held_staff', label: '魔法の杖', tag: 'ornate magic staff', category: 'heldItem', genre: 'ファンタジー・武器', keywords: '魔法使い 魔女' },
  { id: 'held_grimoire', label: '魔導書（グリモワール）', tag: 'glowing grimoire', category: 'heldItem', genre: 'ファンタジー・武器', keywords: '魔法書 本' },
  { id: 'held_potion', label: 'ポーション瓶', tag: 'glowing glass potion bottle', category: 'heldItem', genre: 'ファンタジー・武器', keywords: '薬瓶 錬金術' },
  { id: 'held_lantern', label: 'ランタン', tag: 'glowing lantern', category: 'heldItem', genre: 'ファンタジー・武器', keywords: '灯り 冒険者' },

  // ================= 固有特徴 (extra) =================
  // 顔・肌の特徴
  { id: 'ext_mole_eye', label: '泣きぼくろ（目元のほくろ）', tag: 'mole under eye', category: 'extra', genre: '顔・肌', keywords: 'ホクロ' },
  { id: 'ext_mole_mouth', label: '口元のほくろ', tag: 'mole under mouth', category: 'extra', genre: '顔・肌', keywords: 'ホクロ' },
  { id: 'ext_freckles', label: 'そばかす', tag: 'freckles', category: 'extra', genre: '顔・肌', keywords: 'ソバカス' },
  { id: 'ext_dimples', label: 'えくぼ', tag: 'dimples', category: 'extra', genre: '顔・肌', keywords: '笑顔' },
  { id: 'ext_scar_face', label: '顔の傷跡', tag: 'scar across face', category: 'extra', genre: '顔・肌', keywords: '傷 戦士' },
  { id: 'ext_scar_eye', label: '目元の傷跡', tag: 'scar over eye', category: 'extra', genre: '顔・肌', keywords: '傷' },
  { id: 'ext_blush', label: '軽い頬染め', tag: 'light blush', category: 'extra', genre: '顔・肌', keywords: 'チーク 赤面' },
  { id: 'ext_fang', label: '八重歯・小さな牙', tag: 'small fang', category: 'extra', genre: '顔・肌', keywords: '吸血鬼 牙' },
  { id: 'ext_face_paint', label: 'フェイスペイント・紋様', tag: 'tribal face paint', category: 'extra', genre: '顔・肌', keywords: '化粧 模様' },

  // 瞳・特殊特徴
  { id: 'ext_heterochromia', label: 'オッドアイ（左右異色瞳）', tag: 'heterochromia', category: 'extra', genre: '瞳・特殊', keywords: '異色瞳' },
  { id: 'ext_glowing_eyes', label: '光る瞳', tag: 'glowing eyes', category: 'extra', genre: '瞳・特殊', keywords: '発光 魔法' },
  { id: 'ext_slit_pupils', label: '縦長瞳孔（猫目・竜目）', tag: 'slit pupils', category: 'extra', genre: '瞳・特殊', keywords: '獣人 ドラゴン' },
  { id: 'ext_star_pupils', label: '星型の瞳孔', tag: 'star-shaped pupils', category: 'extra', genre: '瞳・特殊', keywords: 'アイドル アニメ' },
  { id: 'ext_eyepatch', label: '眼帯', tag: 'eyepatch', category: 'extra', genre: '瞳・特殊', keywords: '中二 海賊' },
  { id: 'ext_bandage', label: '頬の絆創膏', tag: 'bandage on cheek', category: 'extra', genre: '瞳・特殊', keywords: 'ばんそうこう' },
  { id: 'ext_nose_bandage', label: '鼻の絆創膏', tag: 'bandage on nose', category: 'extra', genre: '瞳・特殊', keywords: 'ばんそうこう 元気' },

  // タトゥー・装飾・その他
  { id: 'ext_tattoo_arm', label: '腕のタトゥー', tag: 'tattoo on arm', category: 'extra', genre: 'タトゥー・その他', keywords: '刺青' },
  { id: 'ext_tattoo_neck', label: '首元のタトゥー', tag: 'neck tattoo', category: 'extra', genre: 'タトゥー・その他', keywords: '刺青' },
  { id: 'ext_glowing_runes', label: '光るルーン紋章（肌）', tag: 'glowing magical runes on skin', category: 'extra', genre: 'タトゥー・その他', keywords: '魔法 ファンタジー' },
  { id: 'ext_cyber_face', label: 'サイバーライン（顔の機械模様）', tag: 'cybernetic facial lines', category: 'extra', genre: 'タトゥー・その他', keywords: 'アンドロイド SF' },
  { id: 'ext_mech_arm', label: '義手（メカニカルアーム）', tag: 'mechanical prosthetic arm', category: 'extra', genre: 'タトゥー・その他', keywords: 'サイボーグ SF' },
  { id: 'ext_arm_bandages', label: '腕の包帯', tag: 'bandaged arm', category: 'extra', genre: 'タトゥー・その他', keywords: '包帯 戦闘' },
  { id: 'ext_nail_polish', label: 'ネイル・マニキュア', tag: 'nail polish', category: 'extra', genre: 'タトゥー・その他', keywords: '爪 おしゃれ' },
];