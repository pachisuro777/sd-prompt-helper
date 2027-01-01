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
  // 現代・カジュアル
  { id: 'out_tshirt', label: 'Tシャツ', tag: 't-shirt', category: 'outfit', genre: '現代・カジュアル' },
  { id: 'out_shirt', label: '白シャツ', tag: 'white collared shirt', category: 'outfit', genre: '現代・カジュアル' },
  { id: 'out_blouse', label: 'ブラウス', tag: 'blouse', category: 'outfit', genre: '現代・カジュアル' },
  { id: 'out_knit', label: 'ニットセーター', tag: 'knit sweater', category: 'outfit', genre: '現代・カジュアル' },
  { id: 'out_turtleneck', label: 'タートルネック', tag: 'turtleneck sweater', category: 'outfit', genre: '現代・カジュアル' },
  { id: 'out_cardigan', label: 'カーディガン', tag: 'cardigan', category: 'outfit', genre: '現代・カジュアル' },
  { id: 'out_hoodie', label: 'パーカー（フーディ）', tag: 'hoodie', category: 'outfit', genre: '現代・カジュアル' },
  { id: 'out_jeans', label: 'デニム・ジーンズ', tag: 'denim jeans', category: 'outfit', genre: '現代・カジュアル' },
  { id: 'out_shorts', label: 'ショートパンツ', tag: 'denim shorts', category: 'outfit', genre: '現代・カジュアル' },
  { id: 'out_pleated_skirt', label: 'プリーツスカート', tag: 'pleated skirt', category: 'outfit', genre: '現代・カジュアル' },
  { id: 'out_long_skirt', label: 'ロングスカート', tag: 'long skirt', category: 'outfit', genre: '現代・カジュアル' },
  { id: 'out_onepiece', label: 'ワンピース', tag: 'sundress', category: 'outfit', genre: '現代・カジュアル' },
  // アウター・防寒
  { id: 'out_trench', label: 'トレンチコート', tag: 'trench coat', category: 'outfit', genre: 'アウター・防寒' },
  { id: 'out_denim_jacket', label: 'デニムジャケット', tag: 'denim jacket', category: 'outfit', genre: 'アウター・防寒' },
  { id: 'out_leather_jacket', label: 'レザージャケット', tag: 'leather jacket', category: 'outfit', genre: 'アウター・防寒' },
  { id: 'out_down_jacket', label: 'ダウンジャケット', tag: 'puffer jacket', category: 'outfit', genre: 'アウター・防寒' },
  { id: 'out_duffle', label: 'ダッフルコート', tag: 'duffle coat', category: 'outfit', genre: 'アウター・防寒' },
  { id: 'out_scarf', label: 'マフラー・スカーフ', tag: 'scarf', category: 'outfit', genre: 'アウター・防寒' },
  // 制服・ビジネス・フォーマル
  { id: 'out_blazer', label: 'ブレザー制服', tag: 'school blazer, necktie', category: 'outfit', genre: '制服・ビジネス' },
  { id: 'out_sailor', label: 'セーラー服', tag: 'sailor uniform', category: 'outfit', genre: '制服・ビジネス' },
  { id: 'out_suit', label: 'ビジネススーツ', tag: 'tailored business suit', category: 'outfit', genre: '制服・ビジネス' },
  { id: 'out_apron', label: 'カフェエプロン', tag: 'cafe apron', category: 'outfit', genre: '制服・ビジネス' },
  { id: 'out_labcoat', label: '白衣', tag: 'white lab coat', category: 'outfit', genre: '制服・ビジネス' },
  { id: 'out_evening_dress', label: 'イブニングドレス', tag: 'elegant evening dress', category: 'outfit', genre: '制服・ビジネス' },
  // 和装
  { id: 'out_kimono', label: '着物', tag: 'traditional Japanese kimono', category: 'outfit', genre: '和装' },
  { id: 'out_yukata', label: '浴衣', tag: 'yukata', category: 'outfit', genre: '和装' },
  { id: 'out_hakama', label: '袴（はかま）', tag: 'hakama', category: 'outfit', genre: '和装' },
  { id: 'out_haori', label: '羽織', tag: 'haori', category: 'outfit', genre: '和装' },
  // ファンタジー・SF・ゴシック
  { id: 'out_plate_armor', label: 'プレートアーマー（鎧）', tag: 'ornate plate armor', category: 'outfit', genre: 'ファンタジー・SF' },
  { id: 'out_cape', label: 'マント・ケープ', tag: 'flowing cape', category: 'outfit', genre: 'ファンタジー・SF' },
  { id: 'out_mage_robe', label: '魔法使いのローブ', tag: 'wizard robe', category: 'outfit', genre: 'ファンタジー・SF' },
  { id: 'out_gothic', label: 'ゴシックロリータ', tag: 'gothic lolita dress, lace', category: 'outfit', genre: 'ファンタジー・SF' },
  { id: 'out_maid', label: 'メイド服', tag: 'maid dress, frilled apron', category: 'outfit', genre: 'ファンタジー・SF' },
  { id: 'out_techwear', label: 'サイバーパンク・テックウェア', tag: 'futuristic techwear jacket', category: 'outfit', genre: 'ファンタジー・SF' },
  { id: 'out_bodysuit', label: 'SFボディスーツ', tag: 'sci-fi bodysuit', category: 'outfit', genre: 'ファンタジー・SF' },

  // ================= 靴・足元 (footwear / 単一選択) =================
  { id: 'fw_sneakers', label: 'スニーカー', tag: 'sneakers', category: 'footwear', genre: 'カジュアル' },
  { id: 'fw_canvas', label: 'キャンバスシューズ', tag: 'canvas shoes', category: 'footwear', genre: 'カジュアル' },
  { id: 'fw_sandals', label: 'サンダル', tag: 'sandals', category: 'footwear', genre: 'カジュアル' },
  { id: 'fw_loafers', label: 'ローファー', tag: 'leather loafers', category: 'footwear', genre: 'フォーマル・制服' },
  { id: 'fw_heels', label: 'ハイヒール・パンプス', tag: 'high heels', category: 'footwear', genre: 'フォーマル・制服' },
  { id: 'fw_dress_shoes', label: '革靴（ドレスシューズ）', tag: 'leather dress shoes', category: 'footwear', genre: 'フォーマル・制服' },
  { id: 'fw_short_boots', label: 'ショートブーツ', tag: 'ankle leather boots', category: 'footwear', genre: 'ブーツ・特殊' },
  { id: 'fw_long_boots', label: 'ロングブーツ', tag: 'knee-high leather boots', category: 'footwear', genre: 'ブーツ・特殊' },
  { id: 'fw_combat_boots', label: 'コンバットブーツ', tag: 'combat boots', category: 'footwear', genre: 'ブーツ・特殊' },
  { id: 'fw_geta', label: '下駄（げた）', tag: 'traditional wooden geta', category: 'footwear', genre: '和装・ファンタジー' },
  { id: 'fw_zori', label: '草履（ぞうり）＋足袋', tag: 'zori sandals, white tabi socks', category: 'footwear', genre: '和装・ファンタジー' },
  { id: 'fw_greaves', label: '金属グリーヴ（鎧靴）', tag: 'armored metal greaves', category: 'footwear', genre: '和装・ファンタジー' },
  { id: 'fw_barefoot', label: '裸足', tag: 'barefoot', category: 'footwear', genre: '和装・ファンタジー' },

  // ================= アクセサリー (accessories) =================
  // 顔・頭部
  { id: 'acc_glasses', label: '眼鏡（メガネ）', tag: 'glasses', category: 'accessories', genre: '顔・頭部' },
  { id: 'acc_round_glasses', label: '丸眼鏡', tag: 'round glasses', category: 'accessories', genre: '顔・頭部' },
  { id: 'acc_sunglasses', label: 'サングラス', tag: 'sunglasses', category: 'accessories', genre: '顔・頭部' },
  { id: 'acc_beret', label: 'ベレー帽', tag: 'beret', category: 'accessories', genre: '顔・頭部' },
  { id: 'acc_cap', label: 'キャップ（野球帽）', tag: 'baseball cap', category: 'accessories', genre: '顔・頭部' },
  { id: 'acc_knit_hat', label: 'ニット帽', tag: 'beanie hat', category: 'accessories', genre: '顔・頭部' },
  { id: 'acc_straw_hat', label: '麦わら帽子', tag: 'straw hat', category: 'accessories', genre: '顔・頭部' },
  { id: 'acc_witch_hat', label: '魔女帽子', tag: 'witch hat', category: 'accessories', genre: '顔・頭部' },
  { id: 'acc_ribbon', label: 'ヘアリボン', tag: 'hair ribbon', category: 'accessories', genre: '顔・頭部' },
  { id: 'acc_hairpin', label: 'ヘアピン・髪留め', tag: 'hairpin', category: 'accessories', genre: '顔・頭部' },
  { id: 'acc_tiara', label: 'ティアラ・王冠', tag: 'silver tiara', category: 'accessories', genre: '顔・頭部' },
  // 耳・首・手元
  { id: 'acc_earrings', label: 'イヤリング・ピアス', tag: 'silver earrings', category: 'accessories', genre: '耳・首・手元' },
  { id: 'acc_necklace', label: 'ネックレス', tag: 'delicate necklace', category: 'accessories', genre: '耳・首・手元' },
  { id: 'acc_choker', label: 'チョーカー', tag: 'black choker', category: 'accessories', genre: '耳・首・手元' },
  { id: 'acc_headphones', label: '首掛けヘッドホン', tag: 'headphones around neck', category: 'accessories', genre: '耳・首・手元' },
  { id: 'acc_watch', label: '腕時計', tag: 'wristwatch', category: 'accessories', genre: '耳・首・手元' },
  { id: 'acc_bracelet', label: 'ブレスレット', tag: 'bracelet', category: 'accessories', genre: '耳・首・手元' },
  { id: 'acc_gloves', label: '手袋（グローブ）', tag: 'leather gloves', category: 'accessories', genre: '耳・首・手元' },
  { id: 'acc_fingerless', label: '指抜きグローブ', tag: 'fingerless gloves', category: 'accessories', genre: '耳・首・手元' },
  // バッグ・携帯
  { id: 'acc_shoulder_bag', label: 'ショルダーバッグ', tag: 'shoulder bag', category: 'accessories', genre: 'バッグ・携帯' },
  { id: 'acc_backpack', label: 'リュックサック', tag: 'backpack', category: 'accessories', genre: 'バッグ・携帯' },
  { id: 'acc_tote', label: 'トートバッグ', tag: 'canvas tote bag', category: 'accessories', genre: 'バッグ・携帯' },

  // ================= 持ち物 (heldItem) =================
  // 日常・現代
  { id: 'held_coffee', label: 'コーヒーカップ', tag: 'coffee cup', category: 'heldItem', genre: '日常・現代' },
  { id: 'held_phone', label: 'スマートフォン', tag: 'smartphone', category: 'heldItem', genre: '日常・現代' },
  { id: 'held_book', label: '本・小説', tag: 'open book', category: 'heldItem', genre: '日常・現代' },
  { id: 'held_camera', label: '一眼レフカメラ', tag: 'DSLR camera', category: 'heldItem', genre: '日常・現代' },
  { id: 'held_umbrella', label: '傘', tag: 'umbrella', category: 'heldItem', genre: '日常・現代' },
  { id: 'held_parasol', label: '日傘（パラソル）', tag: 'lace parasol', category: 'heldItem', genre: '日常・現代' },
  { id: 'held_bouquet', label: '花束', tag: 'flower bouquet', category: 'heldItem', genre: '日常・現代' },
  { id: 'held_guitar', label: 'ギター', tag: 'acoustic guitar', category: 'heldItem', genre: '日常・現代' },
  { id: 'held_violin', label: 'バイオリン', tag: 'violin', category: 'heldItem', genre: '日常・現代' },
  // ファンタジー・武器
  { id: 'held_sword', label: '片手剣・ロングソード', tag: 'longsword', category: 'heldItem', genre: 'ファンタジー・武器' },
  { id: 'held_katana', label: '日本刀（カタナ）', tag: 'katana', category: 'heldItem', genre: 'ファンタジー・武器' },
  { id: 'held_staff', label: '魔法の杖', tag: 'ornate magic staff', category: 'heldItem', genre: 'ファンタジー・武器' },
  { id: 'held_grimoire', label: '魔導書（グリモワール）', tag: 'glowing grimoire', category: 'heldItem', genre: 'ファンタジー・武器' },
  { id: 'held_bow', label: '弓', tag: 'wooden bow', category: 'heldItem', genre: 'ファンタジー・武器' },
  { id: 'held_lantern', label: 'ランタン', tag: 'glowing lantern', category: 'heldItem', genre: 'ファンタジー・武器' },
  { id: 'held_fan', label: '扇子（せんす）', tag: 'folding fan', category: 'heldItem', genre: 'ファンタジー・武器' },

  // ================= 固有特徴 (extra) =================
  // 顔・肌の特徴
  { id: 'ext_mole_eye', label: '泣きぼくろ（目元のほくろ）', tag: 'mole under eye', category: 'extra', genre: '顔・肌' },
  { id: 'ext_mole_mouth', label: '口元のほくろ', tag: 'mole under mouth', category: 'extra', genre: '顔・肌' },
  { id: 'ext_freckles', label: 'そばかす', tag: 'freckles', category: 'extra', genre: '顔・肌' },
  { id: 'ext_scar_face', label: '顔の傷跡', tag: 'scar across face', category: 'extra', genre: '顔・肌' },
  { id: 'ext_scar_eye', label: '目元の傷跡', tag: 'scar over eye', category: 'extra', genre: '顔・肌' },
  { id: 'ext_blush', label: '軽い頬染め', tag: 'light blush', category: 'extra', genre: '顔・肌' },
  { id: 'ext_fang', label: '八重歯・牙', tag: 'small fang', category: 'extra', genre: '顔・肌' },
  // 瞳・特殊特徴
  { id: 'ext_heterochromia', label: 'オッドアイ（左右異色瞳）', tag: 'heterochromia', category: 'extra', genre: '瞳・特殊' },
  { id: 'ext_glowing_eyes', label: '光る瞳', tag: 'glowing eyes', category: 'extra', genre: '瞳・特殊' },
  { id: 'ext_eyepatch', label: '眼帯', tag: 'eyepatch', category: 'extra', genre: '瞳・特殊' },
  { id: 'ext_bandage', label: '頬の絆創膏', tag: 'bandage on cheek', category: 'extra', genre: '瞳・特殊' },
  // タトゥー・装飾
  { id: 'ext_tattoo_arm', label: '腕のタトゥー', tag: 'tattoo on arm', category: 'extra', genre: 'タトゥー・その他' },
  { id: 'ext_tattoo_neck', label: '首元のタトゥー', tag: 'neck tattoo', category: 'extra', genre: 'タトゥー・その他' },
  { id: 'ext_cyber_face', label: 'サイバーライン（顔の機械模様）', tag: 'cybernetic facial lines', category: 'extra', genre: 'タトゥー・その他' },
  { id: 'ext_nail_polish', label: 'ネイル・マニキュア', tag: 'nail polish', category: 'extra', genre: 'タトゥー・その他' },
];