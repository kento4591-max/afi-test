/* ============================================================
   商品データ（楽天売れ筋プロテインTOP10）
   ------------------------------------------------------------
   ・image と rakutenUrl は楽天アフィリエイトのリンク・画像URLです。
   ・price は変動しやすいため「参考価格」として扱ってください。
     正確な現在価格は rakutenUrl 先の商品ページでご確認ください。
   ・商品を差し替えたい場合は、この配列のオブジェクトを編集・
     追加・削除してください。
   ============================================================ */
export const PRODUCTS = [
  {
    id: 1,
    rank: 1,
    brand: "タマチャンショップ",
    name: "タンパクオトメ",
    type: "ホエイ・ソイ配合（美容プロテイン）",
    volume: "260g",
    price: "2,759円（税抜）〜",
    tags: ["美容成分配合", "女性人気", "楽天受賞歴あり"],
    color: "#D9536A",
    tagline: "楽天年間ランキングでたびたび上位に入る、20〜30代女性から支持される美容特化プロテイン",
    features: [
      "ホエイプロテインとソイプロテインをダブルで配合し、タンパク質と一緒に美容成分も補給できる設計",
      "25種類の美容成分と乳酸菌を配合し、飲みながら美容ケアを意識できる",
      "高タンパク・低糖質設計で、置き換えやダイエット中の栄養補給にも使いやすい",
      "チャイ、ベリー、カカオ、ミックスフルーツなど幅広いフレーバー展開で好みに合わせて選べる"
    ],
    aroma:
      "フレーバーによって香りの個性がはっきりしているのが特徴。カカオ味はほろ苦さのある香ばしい香り、ベリー系は甘酸っぱいフルーティな香りで、粉を開けた瞬間から華やかな香りが広がります。",
    recommendFor: ["美容成分もまとめて摂りたい人", "楽天でランキング実績のある商品を選びたい人", "フレーバーの種類で選びたい人"],
    image: "https://hbb.afl.rakuten.co.jp/hgb/568a8d10.c37fb502.568a8d11.2f282af0/?me_id=1208420&item_id=10020376&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fkyunan%2Fcabinet%2Fbicosume%2Ftanpaku%2Fthum-1.jpg%3F_ex%3D240x240&s=240x240&t=picttext",
    rakutenUrl: "https://a.r10.to/hkGsNZ"
  },
  {
    id: 2,
    rank: 2,
    brand: "X-PLOSION",
    name: "WPCエクスプロージョン ミルクチョコレート味 3kg",
    type: "WPC（ホエイコンセントレート）",
    volume: "3kg",
    price: "10,780円前後",
    tags: ["大容量", "コスパ重視", "定番チョコ味"],
    color: "#6B3A2A",
    tagline: "3kgの大容量とコストパフォーマンスの良さで支持される、王道ミルクチョコレート味のホエイプロテイン",
    features: [
      "3kgの大容量パックで、毎日たっぷり飲みたい人ほど価格を抑えやすい",
      "国内製造のWPC製法で、コクのあるミルクチョコレート風味に仕上げている",
      "1食（30g）あたりタンパク質21.0g・116kcalとバランスの取れた成分設計",
      "水割りでも満足感のある甘さで、牛乳で割るとデザート感覚に近づく"
    ],
    aroma:
      "カカオを思わせる甘くやや香ばしい香りが特徴。水で溶かしても果実味のような甘さの香りがしっかり感じられ、牛乳や豆乳で割るとミルクチョコレートそのものの香りに近づきます。",
    recommendFor: ["とにかく大容量でコスパ良く続けたい人", "定番のチョコ味が好きな人", "国内製造にこだわりたい人"],
    image: "https://hbb.afl.rakuten.co.jp/hgb/568c9874.ea416002.568c9875.f3bd9097/?me_id=1349860&item_id=10000023&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fx-plosion%2Fcabinet%2Fyec%2F11362306%2F241227_10000019.jpg%3F_ex%3D240x240&s=240x240&t=picttext",
    rakutenUrl: "https://a.r10.to/h5dtp0"
  },
  {
    id: 3,
    rank: 3,
    brand: "VITAS（バイタス）",
    name: "ホエイプロテイン100 WPCプロテイン",
    type: "WPC（ホエイコンセントレート）",
    volume: "1000g／700g",
    price: "3,980円前後",
    tags: ["フルーツ系フレーバー", "アミノ酸豊富", "国内製造"],
    color: "#4F7A3E",
    tagline: "フルーツ系フレーバーの豊富さが魅力。美味しさと栄養成分の両方にこだわったホエイプロテイン",
    features: [
      "リンゴヨーグルト、カフェラテ、ピーチヨーグルト、ブルーベリーヨーグルトなどフレーバーが豊富",
      "必須アミノ酸を含む21種類以上のアミノ酸と豊富なビタミン類を配合",
      "フレーバーごとにホエイ原料を厳選し、水で割っても安定した美味しさになるよう設計",
      "国内工場での自社製造による品質管理を実施"
    ],
    aroma:
      "フルーツ系フレーバーは開封時からみずみずしい香りが立ちのぼり、ヨーグルトのような爽やかな酸味の香りが感じられるのが特徴。水で割ってもジュース感覚で飲みやすい香り立ちです。",
    recommendFor: ["フルーツ系の香りが好きな人", "毎日違うフレーバーを楽しみたい人", "水でもしっかり美味しく飲みたい人"],
    image: "https://hbb.afl.rakuten.co.jp/hgb/568c9dad.0a498270.568c9dae.796f95f7/?me_id=1366655&item_id=10000219&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Ftoyomarket%2Fcabinet%2Fprotein%2Fimgrc0152839430.jpg%3F_ex%3D240x240&s=240x240&t=picttext",
    rakutenUrl: "https://a.r10.to/hHdMBk"
  },
  {
    id: 4,
    rank: 4,
    brand: "mariness（竹脇まりな監修）",
    name: "マリネスプロテイン",
    type: "ホエイ・ソイ配合（完全栄養食設計）",
    volume: "345g（約15食分）",
    price: "4,960円前後",
    tags: ["YouTuber監修", "女性向け", "低糖質・保存料無添加"],
    color: "#E4B94B",
    tagline: "人気YouTuber竹脇まりな氏監修。低糖質・保存料無添加にこだわったオールインワン設計のプロテイン",
    features: [
      "ホエイとソイのWプロテイン配合で、腹持ちの良さと飲みやすさを両立",
      "1食分でビタミン11種・ミネラル10種を補給できるオールインワン設計",
      "アミノ酸スコア100に加え、ポリフェノールやビタミンCなど美容サポート成分も配合",
      "チョコ、苺ミルク、黒ごまきな粉、コーヒーなど女性が飲みやすいフレーバー展開"
    ],
    aroma:
      "フレーバーごとの香りの個性がはっきり分かれているのが特徴。チョコは甘さ控えめのカカオの香り、黒ごまきな粉は香ばしい和の香りが立ち、コーヒーはすっきりとした苦みのある香りに仕上がっています。",
    recommendFor: ["低糖質・無添加にこだわりたい人", "ビタミン・ミネラルもまとめて摂りたい人", "和風フレーバーも試したい人"],
    image: "https://hbb.afl.rakuten.co.jp/hgb/568ca6b4.6cf2c12d.568ca6b5.bf3bc32a/?me_id=1407034&item_id=10000000&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fmariness%2Fcabinet%2F08766894%2F10555637%2Fimgrc0093869351.jpg%3F_ex%3D240x240&s=240x240&t=picttext",
    rakutenUrl: "https://a.r10.to/hFOKQu"
  },
  {
    id: 5,
    rank: 5,
    brand: "Myprotein（マイプロテイン）",
    name: "Impact ホエイプロテイン 2.5kg",
    type: "WPC（ホエイコンセントレート）",
    volume: "2.5kg",
    price: "商品ページ参照",
    tags: ["海外通販", "フレーバー30種以上", "大容量"],
    color: "#14213D",
    tagline: "イギリス発、世界的に愛用者の多い定番ホエイプロテイン。30種類以上のフレーバーから選べる",
    features: [
      "必須アミノ酸（EAA）や分岐鎖アミノ酸（BCAA）を含む、栄養バランスに配慮した設計",
      "チョコレートスムースやストロベリークリームなど、選べるフレーバーが非常に豊富",
      "水や牛乳はもちろん、スムージーやヨーグルトに混ぜるアレンジもしやすい",
      "イギリスから直輸入され、大容量2.5kgでコストパフォーマンスを重視する人に人気"
    ],
    aroma:
      "フレーバーの種類が豊富なぶん香りの幅も広く、定番のチョコレートスムースは甘さの効いたココアの香り、フルーツ系フレーバーはシロップのような甘酸っぱい香りが特徴です。",
    recommendFor: ["フレーバーの選択肢を重視したい人", "海外ブランドでも気にしない人", "大容量でコスパを重視したい人"],
    image: "https://hbb.afl.rakuten.co.jp/hgb/568ca9ef.07a0b224.568ca9f0.ab929fed/?me_id=1363648&item_id=10012833&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fmyprotein%2Fcabinet%2Fit3%2F10530943_2500_sam.jpg%3F_ex%3D240x240&s=240x240&t=picttext",
    rakutenUrl: "https://a.r10.to/hY5KXb"
  },
  {
    id: 6,
    rank: 6,
    brand: "be LEGEND（ビーレジェンド）",
    name: "ビーレジェンドプロテイン 選べる2種セット 900g×2袋",
    type: "WPC（ホエイコンセントレート）",
    volume: "900g×2袋",
    price: "商品ページ参照（セット価格）",
    tags: ["フレーバー24種以上", "選べる2種セット", "飲みやすさ重視"],
    color: "#FF5C35",
    tagline: "24種類以上のフレーバーから選べる、飲みやすさに定評のあるWPCホエイプロテイン",
    features: [
      "チョコ、バナナ、抹茶、ヨーグルト、パッションフルーツなど24種類以上のフレーバー展開",
      "選べる2種類セットで、違う味を少しずつ試すことができる",
      "1食あたりタンパク質20g以上を確保しつつ、ザラつきの少ない飲み口を追求",
      "人気YouTuber監修フレーバーなど、話題性のあるラインナップも用意"
    ],
    aroma:
      "フレーバーごとの香りの作り込みに定評があり、定番チョコは甘くまろやかなミルクチョコの香り、抹茶は茶葉の青さを感じる本格的な香りに仕上がっています。",
    recommendFor: ["色々な味を試したい人", "毎日飽きずに続けたい人", "定番から個性派フレーバーまで試したい人"],
    image: "https://hbb.afl.rakuten.co.jp/hgb/568cac8c.d4385860.568cac8d.7dac6c1e/?me_id=1252285&item_id=10000903&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Frealstyle4u%2Fcabinet%2Fshouhin%2Fblco_line.jpg%3F_ex%3D240x240&s=240x240&t=picttext",
    rakutenUrl: "https://a.r10.to/hgrBNs"
  },
  {
    id: 7,
    rank: 7,
    brand: "&Habit（Collatein／コラテイン）",
    name: "コラーゲンプロテイン",
    type: "ホエイ＋コラーゲン配合",
    volume: "商品ページ参照",
    price: "3,980円前後",
    tags: ["コラーゲン配合", "女性向け", "美容サポート"],
    color: "#C9A227",
    tagline: "ホエイプロテインにコラーゲンを組み合わせた、女性向けのボディメイクサポートプロテイン",
    features: [
      "ホエイプロテインにコラーゲンを組み合わせた女性向けの独自設計",
      "鉄・ビタミンCなど、女性が不足しがちな成分も一緒に補給できる",
      "きなこ、ピーチヨーグルト、マンゴーレモンなど飲みやすいフレーバーを展開",
      "飲みやすさを重視したなめらかな口当たりに調整"
    ],
    aroma:
      "フレーバーは果実系が中心で、ピーチヨーグルト味は甘酸っぱく爽やかな香り、きなこ味は香ばしく優しい和の香りが特徴です。",
    recommendFor: ["コラーゲンも一緒に摂りたい人", "内側からのボディメイクを意識したい人", "和風フレーバーも試したい人"],
    image: "https://hbb.afl.rakuten.co.jp/hgb/568cb17a.d16c83dd.568cb17b.5246d817/?me_id=1262435&item_id=10002775&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fkobe-beauty-labo%2Fcabinet%2F1st_thum%2Fclt001.jpg%3F_ex%3D240x240&s=240x240&t=picttext",
    rakutenUrl: "https://a.r10.to/hPfFvo"
  },
  {
    id: 8,
    rank: 8,
    brand: "AMBIQUE（アンビーク）",
    name: "オールインワン プロテイン 1kg",
    type: "ホエイプロテイン（オールインワン設計）",
    volume: "1kg",
    price: "5,480円",
    tags: ["ビタミン・ミネラル配合", "初心者向け", "国産"],
    color: "#E8DCC8",
    tagline: "ビタミン・ミネラルまで一緒に摂れる、初心者にも試しやすいオールインワン設計のプロテイン",
    features: [
      "ビタミン11種・ミネラル4種を配合し、プロテインと一緒に栄養補給ができる",
      "チョコレート、バナナ、ストロベリーヨーグルトなど飲みやすいフレーバーを展開",
      "ダマになりにくく、スッと溶ける粉末設計でシェイカーでも作りやすい",
      "国産・送料無料で、初めてプロテインを試す人にも選びやすい"
    ],
    aroma:
      "バナナ風味は完熟バナナのような甘い香り、ヨーグルト風味はさわやかな酸味の効いた香りが特徴で、いずれも粉っぽさを感じにくい香り立ちに仕上がっています。",
    recommendFor: ["プロテインを初めて試す人", "ビタミン・ミネラルもまとめて摂りたい人", "溶けやすさを重視したい人"],
    image: "https://hbb.afl.rakuten.co.jp/hgb/568cb655.b01f8c12.568cb656.ba98ff38/?me_id=1303383&item_id=10000854&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fbabycresco%2Fcabinet%2Fambique%2Fptotein%2F12407895%2Fimgrc0134074862.jpg%3F_ex%3D240x240&s=240x240&t=picttext",
    rakutenUrl: "https://a.r10.to/hgUuUQ"
  },
  {
    id: 9,
    rank: 9,
    brand: "THE PROTEIN（ザプロ／武内製薬）",
    name: "ソイプロテイン",
    type: "ソイプロテイン（大豆）",
    volume: "1kg／3kg",
    price: "商品ページ参照",
    tags: ["女性人気", "ビタミン11種配合", "和風フレーバー"],
    color: "#A97C50",
    tagline: "女性人気の高いソイプロテイン。タンパク質と一緒に11種のビタミンも補給できる",
    features: [
      "大豆由来のソイプロテインで、腹持ちの良さを重視したい人に向いている",
      "タンパク質に加えて11種類のビタミンを配合したオールインワン設計",
      "チョコ、黒ごまきなこ、ほうじ茶など和風テイストのフレーバーも展開",
      "1kg・3kgから選べ、続けやすい人はまとめ買いもしやすい"
    ],
    aroma:
      "黒ごまきなこ味は香ばしい和の香り、ほうじ茶味はお茶の香ばしさが引き立つ落ち着いた香りが特徴で、甘すぎないフレーバーが揃っています。",
    recommendFor: ["ソイプロテインで腹持ちを重視したい人", "和風フレーバーが好きな人", "ビタミンも一緒に摂りたい人"],
    image: "https://hbb.afl.rakuten.co.jp/hgb/568cb9db.8d92ef25.568cb9dc.2058e4c0/?me_id=1382281&item_id=10000329&pc=https%3A%2F%2Faffiliate.rakuten.co.jp%2Fimg%2Fdefault_image.gif",
    rakutenUrl: "https://a.r10.to/hPK1QP"
  },
  {
    id: 10,
    rank: 10,
    brand: "X-PLOSION",
    name: "WPCエクスプロージョン カフェオレ味 3kg",
    type: "WPC（ホエイコンセントレート）",
    volume: "3kg",
    price: "10,780円前後",
    tags: ["大容量", "コスパ重視", "コーヒー系フレーバー"],
    color: "#5C4433",
    tagline: "大容量3kgとコーヒー系フレーバーの人気を両立した、コスパ重視のホエイプロテイン",
    features: [
      "3kgの大容量で、毎日飲む人ほどコストパフォーマンスを実感しやすい",
      "カフェオレのような香ばしい風味で、ミルクチョコレート味と並ぶ人気フレーバー",
      "国内製造のWPC製法で、1食（30g）あたりタンパク質22.5g・118kcalを確保",
      "水割りでも満足感のある味わいで、牛乳で割るとカフェオレそのものの風味に近づく"
    ],
    aroma:
      "深煎りコーヒーを思わせるほろ苦い香りが中心で、牛乳や豆乳で割るとカフェオレそのものの香ばしい香りに変化します。",
    recommendFor: ["コーヒー系フレーバーが好きな人", "大容量でコスパ良く続けたい人", "国内製造にこだわりたい人"],
    image: "https://hbb.afl.rakuten.co.jp/hgb/568c9874.ea416002.568c9875.f3bd9097/?me_id=1349860&item_id=10000021&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fx-plosion%2Fcabinet%2Fyec%2F09841231%2F250313_10000017.jpg%3F_ex%3D240x240&s=240x240&t=picttext",
    rakutenUrl: "https://a.r10.to/hFEA8M"
  }
];

// 画像が指定されていない場合の仮画像（今回は全商品に実画像があるため通常は使われません）
export function placeholderImage(label, bg) {
  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' width='600' height='600'>` +
    `<rect width='600' height='600' fill='${bg}'/>` +
    `<text x='300' y='288' font-family='sans-serif' font-size='40' fill='#ffffff' text-anchor='middle' font-weight='700'>${label}</text>` +
    `<text x='300' y='336' font-family='sans-serif' font-size='20' fill='#ffffffb0' text-anchor='middle'>仮画像（差し替え用）</text>` +
    `</svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

export function getImage(p) {
  return p.image || placeholderImage(p.brand, p.color);
}
