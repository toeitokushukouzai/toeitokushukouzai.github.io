export type Product = {
  name: string;
  group: string;
  shapes: string;
  grades: string[];
};

export const PRODUCT_GROUPS = [
  "すべて",
  "特殊鋼",
  "普通鋼",
  "ステンレス・非鉄",
  "加工",
];

export const PRODUCTS: Product[] = [
  {
    name: "工具鋼",
    group: "特殊鋼",
    shapes: "丸棒、平、角、板、センターレス",
    grades: [
      "SK3(SKS93)",
      "SK85",
      "SKS",
      "SKD11",
      "SKD61",
      "SKH51",
      "粉末ハイス",
      "プラスチック用金型鋼",
      "ガラス用金型鋼",
      "鍛造用金型鋼",
    ],
  },
  {
    name: "特殊鋼薄板",
    group: "特殊鋼",
    shapes: "",
    grades: ["SK", "SKS2", "SUJ2", "SUS440C", "SKD11", "SKH51", "SUS420J2"],
  },
  {
    name: "鋼帯",
    group: "特殊鋼",
    shapes: "",
    grades: ["焼入鋼帯", "ベーナイト鋼帯", "SUS鋼帯", "SKH51鋼帯"],
  },
  {
    name: "軸受鋼",
    group: "特殊鋼",
    shapes: "丸、板、平、角、六角、引抜材、センターレス",
    grades: ["SUJ2", "SCM", "SNCM"],
  },
  {
    name: "ばね鋼",
    group: "特殊鋼",
    shapes: "",
    grades: ["SUP"],
  },
  {
    name: "構造用鋼",
    group: "普通鋼",
    shapes: "丸棒、板、角、平、センターレス",
    grades: ["S～C", "非調質材", "SCM", "440QT", "S50C", "SNC", "SNCM", "SACM"],
  },
  {
    name: "線材",
    group: "普通鋼",
    shapes: "",
    grades: ["SWRM", "軟鋼線材", "SWRH", "硬鋼線材", "SWRS", "ピアノ線材"],
  },
  {
    name: "鋼管",
    group: "普通鋼",
    shapes: "",
    grades: [
      "SGP",
      "STPY400",
      "STKM13A",
      "OST",
      "STPG370",
      "STPT370",
      "SUJ2",
      "S45C",
      "SUS",
      "SCM",
    ],
  },
  {
    name: "磨き",
    group: "普通鋼",
    shapes: "丸、平、角、六角",
    grades: [
      "SS",
      "S45C",
      "S45CF",
      "SCM435",
      "SCM415",
      "1215",
      "12L14",
      "S45C調質材",
      "SCM435調質材",
    ],
  },
  {
    name: "鋳物",
    group: "普通鋼",
    shapes: "",
    grades: ["FC", "FCD"],
  },
  {
    name: "一般鋼材",
    group: "普通鋼",
    shapes: "",
    grades: ["FB", "アングル", "チャンネル", "H鋼", "角パイプ", "板", "板切"],
  },
  {
    name: "ステンレス鋼",
    group: "ステンレス・非鉄",
    shapes: "丸、板、平、角、六角、センターレス",
    grades: ["SUS304", "SUS303", "SUS316(L材あり)", "SUS630", "SUS403"],
  },
  {
    name: "チタン、インコネル",
    group: "ステンレス・非鉄",
    shapes: "",
    grades: ["チタン", "インコネル"],
  },
  {
    name: "ニッケル",
    group: "ステンレス・非鉄",
    shapes: "",
    grades: ["ニッケル"],
  },
  {
    name: "非鉄金属",
    group: "ステンレス・非鉄",
    shapes: "丸、板、平、角、六角、パイプ",
    grades: [
      "アルミ",
      "銅",
      "真鍮",
      "高力真鍮",
      "カドミレス真鍮",
      "リン青銅",
      "ABB",
      "砲金",
    ],
  },
  {
    name: "加工",
    group: "加工",
    shapes: "",
    grades: [
      "NCバンドソ一切断",
      "超硬丸鋸切断",
      "レーザー切断",
      "ウォータージェット",
      "曲げ加工",
      "各種機械加工",
    ],
  },
];
