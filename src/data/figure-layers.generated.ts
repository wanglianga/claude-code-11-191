// 此文件由 scripts/build-figure-layers.mjs 自动生成，请勿手工编辑。
// 题图分层元数据；字节数为构建期实测（UTF-8 字节，与静态服务器 Content-Length 一致）。
export interface FigureLayerMeta {
  id: string;
  file: string;
  url: string;
  role: "overview" | "line-detail";
  line?: 1 | 2;
  bytes: number;
  window: [number, number, number, number];
  label: string;
}

export const FIGURE_CANONICAL = {
  url: "lessons/geometry.svg",
  bytes: 1084162,
  sha256: "7b5971355f9ece28bdea37a78dc424327b79d8bc3e553376b7dc442783b14c77",
} as const;

export const FIGURE_BUDGET = {
  maxBytes: 722774,
  firstLineStageBytes: 565475,
  firstLineStageRatio: 0.5216,
} as const;

export const FIGURE_LAYERS: readonly FigureLayerMeta[] = [
  {
    "id": "a19-overview",
    "file": "figure/a19-overview.svg",
    "url": "figure/a19-overview.svg",
    "role": "overview",
    "bytes": 132532,
    "window": [
      0,
      0,
      560,
      410
    ],
    "label": "甲册 A19 全图概览（抽稀波线 + 两条参考线）"
  },
  {
    "id": "a19-line-1",
    "file": "figure/a19-line-1.svg",
    "url": "figure/a19-line-1.svg",
    "role": "line-detail",
    "line": 1,
    "bytes": 432943,
    "window": [
      300,
      0,
      260,
      200
    ],
    "label": "参考线①（上升 /）"
  },
  {
    "id": "a19-line-2",
    "file": "figure/a19-line-2.svg",
    "url": "figure/a19-line-2.svg",
    "role": "line-detail",
    "line": 2,
    "bytes": 398427,
    "window": [
      0,
      0,
      260,
      200
    ],
    "label": "参考线②（下降 \\）"
  }
];

export const LINE_FOCUS = {
  "1": {
    "label": "参考线①（上升 /）",
    "lineD": "M32 380 L520 58",
    "window": [
      300,
      0,
      260,
      200
    ]
  },
  "2": {
    "label": "参考线②（下降 \\）",
    "lineD": "M32 58 L520 380",
    "window": [
      0,
      0,
      260,
      200
    ]
  }
} as const;
