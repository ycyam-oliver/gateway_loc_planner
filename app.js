"use strict";

const SVG_NS = "http://www.w3.org/2000/svg";
const MAP_WIDTH = 1148;
const MAP_HEIGHT = 850;
const DEFAULT_GATEWAY_HEIGHT_DELTA_M = 1.55;
const DEFAULT_WALL_LOSS = 10;

const ROOM_COLOURS = {
  Gestation: [47, 155, 95],
  Insemination: [119, 91, 193],
  Farrowing: [79, 120, 142],
  Gilts: [231, 119, 53],
};

const LAAGVEEN_REGIONS = [
  { id: "gestation-a", name: "Upper gestation A", semantic: "Gestation", sowCount: 144, x0: 278, x1: 427, y0: 13, y1: 241, widthM: 20.1, heightM: 40.0, globalX0M: 0.0, globalY0M: -87.8667, clutter: 1 },
  { id: "gestation-b", name: "Upper gestation B", semantic: "Gestation", sowCount: 72, x0: 349, x1: 425, y0: 254, y1: 483, widthM: 11.2, heightM: 40.0, globalX0M: 0.0, globalY0M: -46.2667, clutter: 1 },
  { id: "gestation-c", name: "Gestation C", semantic: "Gestation", sowCount: 240, x0: 147, x1: 335, y0: 530, y1: 781, widthM: 22.6, heightM: 33.5, globalX0M: 0.0, globalY0M: 0.0, clutter: 1 },
  { id: "gestation-d", name: "Gestation C2 (south partition)", semantic: "Gestation", sowCount: 60, x0: 190, x1: 335, y0: 781, y1: 835, widthM: 17.4, heightM: 6.9, globalX0M: 5.2, globalY0M: 33.5, clutter: 1 },
  { id: "insemination", name: "Insemination", semantic: "Insemination", sowCount: 60, x0: 347, x1: 445, y0: 530, y1: 781, widthM: 11.6, heightM: 33.5, globalX0M: 24.2, globalY0M: 0.0, clutter: 2 },
  { id: "farrowing", name: "Farrowing", semantic: "Farrowing", sowCount: 178, x0: 623, x1: 858, y0: 530, y1: 781, widthM: 28.2, heightM: 33.5, globalX0M: 57.2, globalY0M: 0.0, clutter: 4 },
  { id: "gilts", name: "Gilts", semantic: "Gilts", sowCount: 300, x0: 984, x1: 1120, y0: 530, y1: 781, widthM: 16.3, heightM: 33.5, globalX0M: 100.5, globalY0M: 0.0, clutter: 2 },
];

const LAAGVEEN_WALLS = [
  [[278, 13], [1143, 13]], [[278, 13], [278, 530]], [[1143, 13], [1143, 483]],
  [[278, 254], [349, 254]], [[349, 254], [349, 483]], [[278, 483], [1143, 483]],
  [[365, 483], [365, 530]], [[393, 483], [393, 530]], [[707, 483], [707, 530]],
  [[725, 483], [725, 530]], [[789, 483], [789, 530]], [[147, 530], [1120, 530]],
  [[147, 530], [147, 781]], [[1120, 530], [1120, 781]], [[147, 781], [1120, 781]],
  [[190, 781], [190, 835]], [[1080, 781], [1080, 835]], [[190, 835], [1080, 835]],
];

const VAN_DUINHOVEN_REGIONS = [
  { id: "gestation-654", name: "Gestation A", semantic: "Gestation", sowCount: 654, x0: 69, x1: 824, y0: 40, y1: 241, widthM: 96.3, heightM: 23.8, clutter: 1,
    points: [[69, 40], [824, 40], [824, 221], [690, 221], [690, 241], [69, 241]] },
  { id: "insemination-88", name: "Insemination", semantic: "Insemination", sowCount: 88, x0: 705, x1: 960, y0: 241, y1: 318, widthM: 31.9, heightM: 8.3, clutter: 2 },
  { id: "farrowing-130", name: "Farrowing A", semantic: "Farrowing", sowCount: 130, x0: 705, x1: 1052, y0: 318, y1: 488, widthM: 44.5, heightM: 18.6, clutter: 4 },
  { id: "farrowing-150", name: "Farrowing B", semantic: "Farrowing", sowCount: 150, x0: 811, x1: 1074, y0: 502, y1: 782, widthM: 36.0, heightM: 41.3, clutter: 4,
    points: [[811, 502], [1074, 502], [1074, 700], [1022, 700], [1022, 782], [811, 782]] },
  { id: "gestation-90", name: "Gestation B", semantic: "Gestation", sowCount: 90, x0: 407, x1: 690, y0: 715, y1: 823, widthM: 30.5, heightM: 11.7, clutter: 1 },
];

const VAN_DUINHOVEN_WALLS = [
  [[69, 40], [960, 40]], [[69, 40], [69, 261]], [[69, 241], [690, 241]], [[690, 241], [690, 221]],
  [[690, 221], [824, 221]], [[824, 221], [824, 40]], [[69, 261], [690, 261]],
  [[960, 40], [960, 318]], [[705, 241], [993, 241]], [[690, 261], [690, 318]], [[705, 241], [705, 318]],
  [[993, 241], [993, 318]], [[315, 318], [690, 318]], [[705, 318], [1092, 318]], [[315, 318], [315, 675]],
  [[690, 318], [690, 488]], [[705, 318], [705, 488]], [[690, 502], [690, 675]], [[690, 675], [690, 715]], [[690, 715], [690, 823]], [[1092, 318], [1092, 488]],
  [[315, 488], [690, 488]], [[315, 502], [690, 502]], [[705, 488], [1092, 488]],
  [[1092, 488], [1092, 502]], [[705, 502], [1092, 502]], [[315, 675], [690, 675]], [[705, 502], [705, 782]],
  [[811, 502], [811, 782]], [[1074, 502], [1074, 700]], [[1092, 502], [1092, 700]], [[1022, 700], [1092, 700]], [[1022, 700], [1022, 782]], [[690, 782], [705, 782]], [[705, 782], [1022, 782]],
  [[407, 715], [690, 715]], [[407, 715], [407, 823]], [[407, 823], [690, 823]],
];

const WOENSDRECHT_REGIONS = [
  { id: "gilts-400", name: "Gilts", semantic: "Gilts", sowCount: 400,
    x0: 641, x1: 716, y0: 65, y1: 478, widthM: 10.0, heightM: 55.0, clutter: 2,
    points: [[641, 98], [674, 98], [674, 65], [716, 65], [716, 478], [641, 478]] },
  { id: "farrowing-110", name: "Farrowing A", semantic: "Farrowing", sowCount: 110,
    x0: 70, x1: 196, y0: 580, y1: 820, widthM: 17.6, heightM: 32.0, clutter: 4 },
  { id: "farrowing-208", name: "Farrowing B", semantic: "Farrowing", sowCount: 208,
    x0: 203, x1: 402, y0: 580, y1: 820, widthM: 26.5, heightM: 32.0, clutter: 4 },
  { id: "gestation-256", name: "Gestation A", semantic: "Gestation", sowCount: 256,
    x0: 402, x1: 527, y0: 580, y1: 820, widthM: 16.8, heightM: 32.0, clutter: 1 },
  { id: "insemination-198", name: "Insemination A", semantic: "Insemination", sowCount: 198,
    x0: 527, x1: 629, y0: 580, y1: 820, widthM: 13.6, heightM: 32.0, clutter: 2,
    points: [[527, 580], [629, 580], [629, 793], [600, 793], [600, 820], [527, 820]] },
  { id: "insemination-168", name: "Insemination B", semantic: "Insemination", sowCount: 168,
    x0: 641, x1: 737, y0: 580, y1: 820, widthM: 12.9, heightM: 32.0, clutter: 2 },
  { id: "gestation-448", name: "Gestation B", semantic: "Gestation", sowCount: 448,
    x0: 737, x1: 962, y0: 580, y1: 820, widthM: 30.0, heightM: 32.0, clutter: 1 },
];

const WOENSDRECHT_WALLS = [
  [[320, 65], [641, 65]], [[641, 65], [641, 98]], [[641, 98], [674, 98]],
  [[674, 98], [674, 65]], [[674, 65], [1045, 65]], [[1045, 65], [1045, 478]],
  [[1045, 478], [641, 478]], [[629, 478], [320, 478]], [[320, 65], [320, 580]],
  [[629, 478], [629, 580]], [[641, 478], [641, 580]], [[712, 478], [712, 580]],
  [[70, 580], [629, 580]], [[641, 580], [1045, 580]], [[70, 580], [70, 820]], [[1045, 580], [1045, 820]],
  [[70, 820], [600, 820]], [[600, 820], [600, 793]], [[600, 793], [641, 793]],
  [[641, 793], [641, 820]], [[641, 820], [1045, 820]],
  [[196, 580], [196, 820]], [[203, 580], [203, 820]],
];

const WILLEMSEN_REGIONS = [
  { id: "gilts-a", name: "Gilts A", semantic: "Gilts", sowCount: 190, x0: 121, x1: 202, y0: 38, y1: 331, widthM: 10.5, heightM: 48, globalX0M: 10.5, globalY0M: 0, clutter: 2 },
  { id: "gilts-b", name: "Gilts B", semantic: "Gilts", sowCount: 190, x0: 237, x1: 318, y0: 38, y1: 331, widthM: 10.5, heightM: 48, globalX0M: 25.5, globalY0M: 0, clutter: 2 },
  { id: "gestation-a", name: "Gestation A", semantic: "Gestation", sowCount: 380, x0: 729, x1: 807, y0: 38, y1: 331, widthM: 10.5, heightM: 48, globalX0M: 96, globalY0M: 0, clutter: 1 },
  { id: "gestation-b", name: "Gestation B", semantic: "Gestation", sowCount: 380, x0: 829, x1: 906, y0: 38, y1: 331, widthM: 10.5, heightM: 48, globalX0M: 110, globalY0M: 0, clutter: 1 },
  { id: "gestation-c", name: "Gestation C", semantic: "Gestation", sowCount: 380, x0: 927, x1: 1005, y0: 38, y1: 331, widthM: 10.5, heightM: 48, globalX0M: 124, globalY0M: 0, clutter: 1 },
  { id: "gestation-d", name: "Gestation D", semantic: "Gestation", sowCount: 200, x0: 267, x1: 343, y0: 410, y1: 816, widthM: 10.5, heightM: 65, globalX0M: 30, globalY0M: 60, clutter: 1 },
  { id: "gestation-e", name: "Gestation E", semantic: "Gestation", sowCount: 200, x0: 382, x1: 458, y0: 410, y1: 816, widthM: 10.5, heightM: 65, globalX0M: 46, globalY0M: 60, clutter: 1 },
  { id: "insemination", name: "Insemination", semantic: "Insemination", sowCount: 200, x0: 482, x1: 558, y0: 410, y1: 816, widthM: 10.5, heightM: 65, globalX0M: 60, globalY0M: 60, clutter: 2 },
  { id: "farrowing-a", name: "Farrowing A", semantic: "Farrowing", sowCount: 146, x0: 630, x1: 707, y0: 410, y1: 710, widthM: 10.5, heightM: 48, globalX0M: 81, globalY0M: 60, clutter: 4 },
  { id: "farrowing-b", name: "Farrowing B", semantic: "Farrowing", sowCount: 146, x0: 729, x1: 807, y0: 410, y1: 710, widthM: 10.5, heightM: 48, globalX0M: 95, globalY0M: 60, clutter: 4 },
  { id: "farrowing-c", name: "Farrowing C", semantic: "Farrowing", sowCount: 54, x0: 829, x1: 864, y0: 410, y1: 710, widthM: 4.8, heightM: 48, globalX0M: 109, globalY0M: 60, clutter: 4 },
  { id: "gestation-f", name: "Gestation F", semantic: "Gestation", sowCount: 160, x0: 864, x1: 906, y0: 410, y1: 710, widthM: 5.7, heightM: 48, globalX0M: 113.8, globalY0M: 60, clutter: 1 },
  { id: "gestation-g", name: "Gestation G", semantic: "Gestation", sowCount: 190, x0: 927, x1: 1005, y0: 410, y1: 710, widthM: 10.5, heightM: 48, globalX0M: 123, globalY0M: 60, clutter: 1 },
];

const VOSSEN_REGIONS = [
  { id: "gestation", name: "Gestation", semantic: "Gestation", sowCount: 2300,
    x0: 35, x1: 1113, y0: 185, y1: 665, widthM: 144, heightM: 62.3,
    globalX0M: 0, globalY0M: 0, clutter: 1 },
];

const KOEN_VAN_LIMPT_REGIONS = [
  { id: "gestation-967", name: "Gestation A", semantic: "Gestation", sowCount: 967,
    x0: 35, x1: 606, y0: 150, y1: 361, widthM: 85.45, heightM: 31.6,
    globalX0M: 0, globalY0M: 0, clutter: 1,
    points: [[35,150],[572,150],[572,249],[606,249],[606,361],[35,361]] },
  { id: "insemination-64", name: "Insemination", semantic: "Insemination", sowCount: 64,
    x0: 572, x1: 670, y0: 150, y1: 361, widthM: 14.66, heightM: 31.6,
    globalX0M: 80.36, globalY0M: 0, clutter: 2,
    points: [[572,150],[670,150],[670,361],[606,361],[606,249],[572,249]] },
  { id: "farrowing-300", name: "Farrowing", semantic: "Farrowing", sowCount: 300,
    x0: 685, x1: 1113, y0: 150, y1: 361, widthM: 64.04, heightM: 31.6,
    globalX0M: 97.26, globalY0M: 0, clutter: 4 },
  { id: "gestation-60", name: "Gestation B", semantic: "Gestation", sowCount: 60,
    x0: 163, x1: 223, y0: 479, y1: 575, widthM: 9.0, heightM: 14.4,
    globalX0M: 19.15, globalY0M: 49.23, clutter: 1 },
  { id: "gilts-52", name: "Gilts", semantic: "Gilts", sowCount: 52,
    x0: 688, x1: 732, y0: 479, y1: 575, widthM: 6.5, heightM: 14.4,
    globalX0M: 97.65, globalY0M: 49.23, clutter: 2 },
];

const FARMS = {
  laagveen: {
    id: "laagveen", name: "Laagveen", data: window.OPTIMIZED_LAYOUT_DATA,
    minGateways: window.OPTIMIZED_LAYOUT_DATA?.minGatewayCount ?? 10,
    maxGateways: window.OPTIMIZED_LAYOUT_DATA?.maxGatewayCount ?? 32, pixelToMetre: 0.12,
    physicalMode: "region-global",
    physicalBlocks: [
      { x0: 278, x1: 1143, y0: 13, y1: 241, globalX0M: 0, globalY0M: -87.8667, widthM: 117, heightM: 40 },
      { x0: 349, x1: 1143, y0: 254, y1: 483, globalX0M: 0, globalY0M: -46.2667, widthM: 117, heightM: 40 },
      { x0: 147, x1: 1120, y0: 530, y1: 781, globalX0M: 0, globalY0M: 0, widthM: 117, heightM: 33.5 },
      { x0: 190, x1: 1080, y0: 781, y1: 835, globalX0M: 5.2, globalY0M: 33.5, widthM: 111.6, heightM: 6.9 },
    ],
    regions: LAAGVEEN_REGIONS, walls: LAAGVEEN_WALLS,
    semantics: ["Gestation", "Insemination", "Farrowing", "Gilts"],
    coverageRects: [
      { x: 278, y: 13, width: 865, height: 228 },
      { x: 349, y: 254, width: 794, height: 229 },
      { x: 147, y: 530, width: 973, height: 251 },
      { x: 190, y: 781, width: 890, height: 54 },
    ],
    badges: [
      { regionId: "gestation-a", x: 288, y: 27, width: 129, label: "GESTATION A" },
      { regionId: "gestation-b", x: 393, y: 423, width: 154, label: "GESTATION B", rotate: -90 },
      { regionId: "gestation-c", x: 158, y: 544, width: 166, label: "GESTATION C" },
      { regionId: "gestation-d", x: 341, y: 794, width: 128, height: 26, label: "GESTATION C2", small: true },
      { regionId: "insemination", x: 413, y: 753, width: 195, label: "INSEMINATION", rotate: -90 },
      { regionId: "farrowing", x: 642, y: 544, width: 197, label: "FARROWING" },
      { regionId: "gilts", x: 994, y: 544, width: 116, label: "GILTS" },
    ],
    dynamicBase: false,
    receptionHelp: "Chance of usable reception in the weaker spots of the least-covered room.",
  },
  "van-duinhoven-oss": {
    id: "van-duinhoven-oss", name: "van Duinhoven Oss", data: window.VAN_DUINHOVEN_LAYOUT_DATA,
    minGateways: window.VAN_DUINHOVEN_LAYOUT_DATA?.minGatewayCount ?? 9,
    maxGateways: window.VAN_DUINHOVEN_LAYOUT_DATA?.maxGatewayCount ?? 23,
    pixelToMetre: 0.12, physicalMode: "region-centred", referencePixelsPerMetre: 8.0,
    regions: VAN_DUINHOVEN_REGIONS, walls: VAN_DUINHOVEN_WALLS,
    coverageInterestOnly: true,
    semantics: ["Gestation", "Insemination", "Farrowing"],
    coverageRects: [
      { x: 69, y: 40, width: 891, height: 221 },
      { x: 705, y: 241, width: 288, height: 77 },
      { x: 315, y: 318, width: 777, height: 170 },
      { x: 315, y: 502, width: 707, height: 321 },
      { x: 1022, y: 502, width: 70, height: 198 },
      { x: 407, y: 715, width: 285, height: 108 },
    ],
    badges: [
      { regionId: "gestation-654", x: 86, y: 55, width: 145, label: "GESTATION A" },
      { regionId: "insemination-88", x: 720, y: 246, width: 155, label: "INSEMINATION" },
      { regionId: "farrowing-130", x: 720, y: 332, width: 155, label: "FARROWING A" },
      { regionId: "farrowing-150", x: 828, y: 516, width: 155, label: "FARROWING B" },
      { regionId: "gestation-90", x: 423, y: 727, width: 145, label: "GESTATION B" },
    ],
    dynamicBase: true,
    shells: [
      { x: 69, y: 40, width: 755, height: 201, pattern: "pen-grid" },
      { x: 824, y: 40, width: 136, height: 201, service: true },
      { points: [[69, 241], [690, 241], [690, 221], [824, 221], [824, 241], [705, 241], [705, 261], [69, 261]], corridor: true, pattern: "corridor-hatch" },
      { x: 690, y: 261, width: 15, height: 57, corridor: true, pattern: "corridor-hatch" },
      { x: 705, y: 241, width: 255, height: 77, pattern: "pen-grid" },
      { x: 960, y: 241, width: 33, height: 77, corridor: true },
      { x: 315, y: 318, width: 125, height: 170, service: true },
      { x: 440, y: 318, width: 250, height: 170, pattern: "pen-grid" },
      { x: 690, y: 318, width: 15, height: 170, corridor: true, pattern: "corridor-hatch" },
      { x: 705, y: 318, width: 347, height: 170, pattern: "farrowing-grid" },
      { x: 1052, y: 318, width: 40, height: 170, corridor: true },
      { x: 315, y: 502, width: 375, height: 173, pattern: "pen-grid" },
      { x: 690, y: 502, width: 15, height: 280, corridor: true, pattern: "corridor-hatch" },
      { x: 705, y: 502, width: 106, height: 280, pattern: "pen-grid" },
      { points: [[811, 502], [1074, 502], [1074, 700], [1022, 700], [1022, 782], [811, 782]], pattern: "farrowing-grid" },
      { x: 1074, y: 502, width: 18, height: 198, corridor: true, pattern: "corridor-hatch" },
      { x: 407, y: 715, width: 283, height: 108, pattern: "gestation-grid" },
    ],
    aisles: [
      { x: 69, y: 146, width: 755, height: 16 },
      { x: 705, y: 274, width: 255, height: 12 },
      { x: 315, y: 488, width: 777, height: 14, corridor: true, pattern: "corridor-hatch" },
      { x: 315, y: 548, width: 375, height: 15 },
      { x: 705, y: 606, width: 317, height: 15 },
    ],
    detailGrids: [
      { x: 69, y: 40, width: 755, height: 201, columns: 12, rows: 2 },
      { x: 705, y: 241, width: 255, height: 77, columns: 18, rows: 2 },
      { x: 440, y: 318, width: 250, height: 170, columns: 6, rows: 2 },
      { x: 705, y: 318, width: 347, height: 170, columns: 7, rows: 2 },
      { x: 315, y: 502, width: 375, height: 173, columns: 7, rows: 3 },
      { x: 705, y: 502, width: 106, height: 280, columns: 2, rows: 4 },
      { x: 811, y: 502, width: 211, height: 280, columns: 6, rows: 4 },
      { x: 1022, y: 502, width: 52, height: 198, columns: 2, rows: 3 },
      { x: 407, y: 715, width: 283, height: 108, columns: 6, rows: 2 },
    ],
    constructionLines: [
      [[69, 40], [960, 40]], [[69, 40], [69, 261]], [[69, 241], [690, 241]], [[690, 241], [690, 221]],
      [[690, 221], [824, 221]], [[824, 221], [824, 40]], [[69, 261], [690, 261]], [[690, 261], [705, 261]],
      [[690, 261], [690, 318]], [[705, 241], [705, 261]], [[824, 221], [824, 241]],
      [[960, 40], [960, 318]], [[705, 241], [993, 241]], [[705, 241], [705, 318]],
      [[993, 241], [993, 318]], [[315, 318], [690, 318]], [[705, 318], [1092, 318]],
      [[315, 318], [315, 675]], [[690, 318], [690, 488]], [[690, 502], [690, 675]], [[690, 675], [690, 715]], [[690, 715], [690, 823]],
      [[705, 318], [705, 488]], [[1052, 318], [1052, 488]], [[1092, 318], [1092, 488]],
      [[315, 488], [690, 488]], [[705, 488], [1092, 488]], [[1092, 488], [1092, 502]], [[315, 502], [690, 502]],
      [[705, 502], [1092, 502]], [[315, 675], [690, 675]], [[705, 502], [705, 782]],
      [[811, 502], [811, 782]], [[1074, 502], [1074, 700]], [[1092, 502], [1092, 700]], [[1022, 700], [1092, 700]], [[1022, 700], [1022, 782]], [[690, 782], [705, 782]], [[705, 782], [1022, 782]],
      [[407, 715], [690, 715]], [[407, 715], [407, 823]], [[407, 823], [690, 823]],
    ],
    serviceDetails: [
      { type: "circle", cx: 268, cy: 348, r: 16 },
      { type: "circle", cx: 287, cy: 373, r: 16 },
      { type: "circle", cx: 266, cy: 399, r: 16 },
      { type: "circle", cx: 287, cy: 424, r: 16 },
      { type: "rect", x: 266, y: 506, width: 48, height: 66 },
      { type: "line", x1: 266, y1: 518, x2: 314, y2: 518 },
      { type: "line", x1: 266, y1: 530, x2: 314, y2: 530 },
      { type: "line", x1: 266, y1: 542, x2: 314, y2: 542 },
      { type: "line", x1: 266, y1: 554, x2: 314, y2: 554 },
      { type: "rect", x: 842, y: 58, width: 22, height: 15 },
      { type: "rect", x: 905, y: 58, width: 18, height: 15 },
      { type: "rect", x: 872, y: 112, width: 42, height: 27 },
      { type: "line", x1: 960, y1: 266, x2: 993, y2: 266 },
      { type: "line", x1: 960, y1: 293, x2: 993, y2: 293 },
      { type: "line", x1: 1052, y1: 348, x2: 1092, y2: 348 },
      { type: "line", x1: 1074, y1: 348, x2: 1074, y2: 434 },
      { type: "line", x1: 1052, y1: 434, x2: 1092, y2: 434 },
    ],
    planLabels: [
      { x: 848, y: 132, text: "SERVICE / TECHNICAL" },
      { x: 964, y: 278, text: "SERVICE", vertical: true },
      { x: 248, y: 451, text: "TANKS / ACCESS" },
      { x: 327, y: 336, text: "WORK / STORAGE" },
      { x: 492, y: 404, text: "UNTAGGED STABLE" },
      { x: 465, y: 595, text: "UNTAGGED STABLE" },
      { x: 718, y: 662, text: "UNTAGGED" },
      { x: 1064, y: 404, text: "SERVICE", vertical: true },
      { x: 826, y: 499, text: "CENTRAL GANG", small: true },
    ],
    dimensions: [
      { x: 405, y: 32, text: "96.3 m" },
      { x: 54, y: 138, text: "23.8 m", vertical: true },
      { x: 510, y: 844, text: "30.5 m" },
      { x: 1110, y: 618, text: "41.3 m", vertical: true },
    ],
    receptionHelp: "Chance of usable reception in the weaker spots of the least-covered room.",
  },
  woensdrecht: {
    id: "woensdrecht", name: "Woensdrecht", data: window.WOENSDRECHT_LAYOUT_DATA,
    minGateways: window.WOENSDRECHT_LAYOUT_DATA?.minGatewayCount ?? 15,
    maxGateways: window.WOENSDRECHT_LAYOUT_DATA?.maxGatewayCount ?? 36,
    pixelToMetre: 1 / 7.5, physicalMode: "uniform",
    regions: WOENSDRECHT_REGIONS, walls: WOENSDRECHT_WALLS,
    coverageInterestOnly: true,
    semantics: ["Gestation", "Insemination", "Farrowing", "Gilts"],
    coverageRects: [
      { x: 641, y: 65, width: 75, height: 413 },
      { x: 70, y: 580, width: 126, height: 240 },
      { x: 203, y: 580, width: 199, height: 240 },
      { x: 402, y: 580, width: 125, height: 240 },
      { x: 527, y: 580, width: 102, height: 240 },
      { x: 641, y: 580, width: 96, height: 240 },
      { x: 737, y: 580, width: 225, height: 240 },
    ],
    badges: [
      { regionId: "gilts-400", x: 687, y: 174, width: 78, label: "GILTS", rotate: 90 },
      { regionId: "farrowing-110", x: 75, y: 590, width: 118, label: "FARROWING A", small: true },
      { regionId: "farrowing-208", x: 218, y: 590, width: 132, label: "FARROWING B", small: true },
      { regionId: "gestation-256", x: 408, y: 590, width: 114, label: "GESTATION A", small: true },
      { regionId: "insemination-198", x: 530, y: 590, width: 96, height: 44,
        labelLines: ["INSEMINATION", "A"] },
      { regionId: "insemination-168", x: 642, y: 590, width: 94, height: 44,
        labelLines: ["INSEMINATION", "B"] },
      { regionId: "gestation-448", x: 751, y: 590, width: 145, label: "GESTATION B" },
    ],
    dynamicBase: true,
    shells: [
      { points: [[320, 65], [641, 65], [641, 98], [674, 98], [674, 65], [1045, 65], [1045, 478], [320, 478]], pattern: "pen-grid" },
      { x: 320, y: 478, width: 309, height: 102, service: true },
      { x: 629, y: 478, width: 12, height: 102, corridor: true, pattern: "corridor-hatch" },
      { x: 641, y: 478, width: 71, height: 102, service: true },
      { x: 712, y: 478, width: 333, height: 102, service: true },
      { points: [[70, 580], [1045, 580], [1045, 820], [641, 820], [641, 793],
        [600, 793], [600, 820], [70, 820]], pattern: "pen-grid" },
      { x: 196, y: 580, width: 7, height: 240, corridor: true, pattern: "corridor-hatch" },
      { x: 629, y: 580, width: 12, height: 213, corridor: true, pattern: "corridor-hatch" },
      { x: 962, y: 580, width: 83, height: 240, service: true },
    ],
    aisles: [
      { x: 320, y: 266, width: 725, height: 16 },
      { x: 70, y: 687, width: 892, height: 16 },
    ],
    detailGrids: [
      { x: 641, y: 98, width: 33, height: 380, columns: 1, rows: 5 },
      { x: 674, y: 65, width: 42, height: 413, columns: 1, rows: 5 },
      { x: 70, y: 580, width: 126, height: 240, columns: 4, rows: 4 },
      { x: 203, y: 580, width: 199, height: 240, columns: 6, rows: 4 },
      { x: 402, y: 580, width: 125, height: 240, columns: 4, rows: 4 },
      { x: 527, y: 580, width: 73, height: 240, columns: 2, rows: 4 },
      { x: 600, y: 580, width: 29, height: 213, columns: 1, rows: 3 },
      { x: 641, y: 580, width: 96, height: 240, columns: 3, rows: 4 },
      { x: 737, y: 580, width: 225, height: 240, columns: 6, rows: 4 },
    ],
    constructionLines: [
      [[320, 65], [641, 65]], [[641, 65], [641, 98]], [[641, 98], [674, 98]],
      [[674, 98], [674, 65]], [[674, 65], [1045, 65]], [[1045, 65], [1045, 478]],
      [[1045, 478], [641, 478]], [[629, 478], [320, 478]], [[320, 478], [320, 65]], [[320, 266], [1045, 266]], [[320, 282], [1045, 282]],
      [[641, 98], [674, 98]], [[674, 65], [716, 65]], [[641, 98], [641, 478]], [[716, 65], [716, 478]],
      [[320, 478], [320, 580]], [[629, 478], [629, 580]], [[641, 478], [641, 580]], [[712, 478], [712, 580]],
      [[70, 580], [629, 580]], [[641, 580], [1045, 580]], [[70, 580], [70, 820]], [[1045, 580], [1045, 820]],
      [[70, 820], [600, 820]], [[600, 820], [600, 793]], [[600, 793], [641, 793]],
      [[641, 793], [641, 820]], [[641, 820], [1045, 820]],
      [[196, 580], [196, 820]], [[203, 580], [203, 820]], [[402, 580], [402, 820]],
      [[527, 580], [527, 820]], [[629, 580], [629, 793]], [[641, 580], [641, 820]],
      [[737, 580], [737, 820]], [[962, 580], [962, 820]], [[70, 687], [962, 687]], [[70, 703], [962, 703]],
    ],
    serviceDetails: [
      { type: "rect", x: 565, y: 488, width: 39, height: 20 },
      { type: "rect", x: 565, y: 516, width: 39, height: 20 },
      { type: "rect", x: 565, y: 544, width: 39, height: 25 },
      { type: "circle", cx: 575, cy: 526, r: 4 },
      { type: "circle", cx: 594, cy: 526, r: 4 },
      { type: "rect", x: 668, y: 489, width: 36, height: 23 },
      { type: "rect", x: 668, y: 520, width: 36, height: 44 },
      { type: "line", x1: 676, y1: 531, x2: 696, y2: 531 },
      { type: "line", x1: 676, y1: 542, x2: 696, y2: 542 },
      { type: "line", x1: 676, y1: 553, x2: 696, y2: 553 },
      { type: "circle", cx: 750, cy: 529, r: 13 },
      { type: "circle", cx: 788, cy: 529, r: 13 },
      { type: "circle", cx: 826, cy: 529, r: 13 },
      { type: "circle", cx: 864, cy: 529, r: 13 },
      { type: "circle", cx: 902, cy: 529, r: 13 },
      { type: "line", x1: 978, y1: 610, x2: 1028, y2: 610 },
      { type: "line", x1: 978, y1: 650, x2: 1028, y2: 650 },
      { type: "line", x1: 978, y1: 690, x2: 1028, y2: 690 },
      { type: "line", x1: 978, y1: 730, x2: 1028, y2: 730 },
      { type: "line", x1: 978, y1: 770, x2: 1028, y2: 770 },
    ],
    planLabels: [
      { x: 445, y: 240, text: "UNTAGGED STABLE" },
      { x: 842, y: 240, text: "UNTAGGED STABLE" },
      { x: 406, y: 535, text: "ACCESS / SERVICE" },
      { x: 686, y: 540, lines: ["OFFICE", "TECHNICAL"], small: true },
      { x: 826, y: 566, text: "TECHNICAL EQUIPMENT", small: true, centered: true },
      { x: 638, y: 704, text: "SERVICE", vertical: true },
      { x: 1004, y: 686, lines: ["UNTAGGED", "SERVICE"], small: true },
    ],
    dimensions: [
      { x: 530, y: 844, text: "130 m" },
      { x: 1067, y: 700, text: "32 m", vertical: true },
      { x: 677, y: 51, text: "10 m" },
      { x: 747, y: 273, text: "55 m", vertical: true },
    ],
    receptionHelp: "Chance of usable reception in the weaker spots of the least-covered room.",
  },
  willemsen: {
    id: "willemsen", name: "Willemsen", data: window.WILLEMSEN_LAYOUT_DATA,
    minGateways: window.WILLEMSEN_LAYOUT_DATA?.minGatewayCount ?? 26,
    maxGateways: window.WILLEMSEN_LAYOUT_DATA?.maxGatewayCount ?? 44,
    pixelToMetre: 0.13, physicalMode: "region-global", coverageInterestOnly: true,
    regions: WILLEMSEN_REGIONS, walls: [], semantics: ["Gestation", "Insemination", "Farrowing", "Gilts"],
    coverageRects: [{ x: 45, y: 38, width: 1065, height: 293 }, { x: 45, y: 410, width: 1060, height: 406 }],
    badges: [
      { regionId: "gilts-a", x: 126, y: 48, width: 70, label: "GILTS A", small: true },
      { regionId: "gilts-b", x: 242, y: 48, width: 70, label: "GILTS B", small: true },
      { regionId: "gestation-a", x: 733, y: 48, width: 70, label: "GEST. A", small: true },
      { regionId: "gestation-b", x: 833, y: 48, width: 70, label: "GEST. B", small: true },
      { regionId: "gestation-c", x: 931, y: 48, width: 70, label: "GEST. C", small: true },
      { regionId: "gestation-d", x: 270, y: 420, width: 70, label: "GEST. D", small: true },
      { regionId: "gestation-e", x: 385, y: 420, width: 70, label: "GEST. E", small: true },
      { regionId: "insemination", x: 485, y: 420, width: 70, height: 43, labelLines: ["INSEMIN.", "ROOM"], small: true },
      { regionId: "farrowing-a", x: 633, y: 420, width: 70, height: 43, labelLines: ["FARROW.", "A"], small: true },
      { regionId: "farrowing-b", x: 733, y: 420, width: 70, height: 43, labelLines: ["FARROW.", "B"], small: true },
      { regionId: "farrowing-c", x: 864, y: 510, width: 70, label: "FARROW. C", rotate: 90, small: true },
      { regionId: "gestation-f", x: 902, y: 510, width: 70, label: "GEST. F", rotate: 90, small: true },
      { regionId: "gestation-g", x: 931, y: 420, width: 70, label: "GEST. G", small: true },
    ],
    dynamicBase: true,
    shells: [
      { x: 121, y: 38, width: 81, height: 293, pattern: "pen-grid" },
      { x: 237, y: 38, width: 81, height: 293, pattern: "pen-grid" },
      { x: 345, y: 38, width: 79, height: 293, service: true },
      { points: [[482,38],[582,38],[582,230],[558,230],[558,331],[482,331]], service: true },
      { x: 630, y: 38, width: 77, height: 293, service: true },
      { x: 729, y: 38, width: 78, height: 293, pattern: "pen-grid" },
      { x: 829, y: 38, width: 77, height: 293, pattern: "pen-grid" },
      { x: 927, y: 38, width: 78, height: 293, pattern: "pen-grid" },
      { x: 1030, y: 38, width: 39, height: 262, service: true },
      { x: 45, y: 331, width: 985, height: 79, corridor: true, pattern: "corridor-hatch" },
      { x: 1030, y: 300, width: 80, height: 110, service: true },
      { x: 45, y: 410, width: 79, height: 406, service: true },
      { x: 160, y: 410, width: 73, height: 406, service: true },
      { x: 267, y: 410, width: 76, height: 406, pattern: "pen-grid" },
      { x: 382, y: 410, width: 76, height: 406, pattern: "pen-grid" },
      { x: 482, y: 410, width: 76, height: 406, pattern: "pen-grid" },
      { x: 630, y: 410, width: 77, height: 300, pattern: "farrowing-grid" },
      { x: 729, y: 410, width: 78, height: 300, pattern: "farrowing-grid" },
      { x: 829, y: 410, width: 77, height: 300, pattern: "pen-grid" },
      { x: 927, y: 410, width: 183, height: 300, service: true },
    ],
    aisles: [
      { x: 121, y: 178, width: 81, height: 16 }, { x: 237, y: 178, width: 81, height: 16 },
      { x: 729, y: 178, width: 78, height: 16 }, { x: 829, y: 178, width: 77, height: 16 },
      { x: 927, y: 178, width: 78, height: 16 },
      { x: 267, y: 600, width: 76, height: 15 }, { x: 382, y: 600, width: 76, height: 15 },
      { x: 482, y: 600, width: 76, height: 15 },
      { x: 630, y: 545, width: 77, height: 15 }, { x: 729, y: 545, width: 78, height: 15 },
      { x: 829, y: 545, width: 77, height: 15 }, { x: 927, y: 545, width: 78, height: 15 },
    ],
    detailGrids: [
      { x: 121, y: 38, width: 81, height: 293, columns: 2, rows: 4 },
      { x: 237, y: 38, width: 81, height: 293, columns: 2, rows: 4 },
      { x: 729, y: 38, width: 78, height: 293, columns: 2, rows: 4 },
      { x: 829, y: 38, width: 77, height: 293, columns: 2, rows: 4 },
      { x: 927, y: 38, width: 78, height: 293, columns: 2, rows: 4 },
      { x: 267, y: 410, width: 76, height: 406, columns: 2, rows: 5 },
      { x: 382, y: 410, width: 76, height: 406, columns: 2, rows: 5 },
      { x: 482, y: 410, width: 76, height: 406, columns: 2, rows: 5 },
      { x: 630, y: 410, width: 77, height: 300, columns: 2, rows: 4 },
      { x: 729, y: 410, width: 78, height: 300, columns: 2, rows: 4 },
      { x: 829, y: 410, width: 77, height: 300, columns: 2, rows: 4 },
      { x: 927, y: 410, width: 78, height: 300, columns: 2, rows: 4 },
    ],
    constructionLines: [
      [[121,38],[202,38]], [[202,38],[202,331]], [[202,331],[121,331]], [[121,331],[121,38]],
      [[237,38],[318,38]], [[318,38],[318,331]], [[318,331],[237,331]], [[237,331],[237,38]],
      [[345,38],[424,38]], [[424,38],[424,331]], [[424,331],[345,331]], [[345,331],[345,38]],
      [[482,38],[582,38]], [[582,38],[582,230]], [[582,230],[558,230]], [[558,230],[558,331]], [[558,331],[482,331]], [[482,331],[482,38]], [[482,230],[582,230]],
      [[630,38],[707,38]], [[707,38],[707,331]], [[707,331],[630,331]], [[630,331],[630,38]],
      [[630,230],[707,230]], [[630,306],[707,306]], [[669,306],[669,331]],
      [[729,38],[807,38]], [[807,38],[807,331]], [[807,331],[729,331]], [[729,331],[729,38]],
      [[829,38],[906,38]], [[906,38],[906,331]], [[906,331],[829,331]], [[829,331],[829,38]],
      [[927,38],[1005,38]], [[1005,38],[1005,331]], [[1005,331],[927,331]], [[927,331],[927,38]],
      [[1030,38],[1069,38]], [[1069,38],[1069,300]], [[1069,300],[1030,300]], [[1030,300],[1030,38]], [[1030,170],[1069,170]],
      [[45,331],[1030,331]], [[1030,331],[1030,410]], [[1030,410],[45,410]], [[45,410],[45,331]],
      [[1030,300],[1110,300]], [[1110,300],[1110,410]], [[1110,410],[1030,410]], [[1030,410],[1030,300]],
      [[45,410],[45,816]], [[45,816],[124,816]], [[124,816],[124,410]],
      [[160,410],[160,816]], [[160,816],[233,816]], [[233,816],[233,410]],
      [[267,410],[267,816]], [[267,816],[343,816]], [[343,816],[343,410]],
      [[382,410],[382,816]], [[382,816],[458,816]], [[458,816],[458,410]],
      [[482,410],[482,816]], [[482,816],[558,816]], [[558,816],[558,410]],
      [[630,410],[630,710]], [[630,710],[707,710]], [[707,710],[707,410]],
      [[729,410],[729,710]], [[729,710],[807,710]], [[807,710],[807,410]],
      [[829,410],[829,710]], [[829,710],[906,710]], [[906,710],[906,410]], [[864,410],[864,710]],
      [[927,410],[927,710]], [[927,710],[1110,710]], [[1110,710],[1110,410]], [[1005,410],[1005,710]],
    ],
    serviceDetails: [],
    planLabels: [
      { x: 384, y: 185, text: "EMPTY", centered: true },
      { x: 532, y: 135, lines: ["WORKSHOP", "DIRTY AREA"], small: true },
      { x: 520, y: 278, text: "WORKSHOP", centered: true, small: true },
      { x: 668, y: 142, lines: ["STORAGE", "DIRTY AREA"], small: true },
      { x: 668, y: 272, text: "(1)", centered: true, small: true },
      { x: 649, y: 323, text: "(2)", centered: true, small: true },
      { x: 688, y: 323, text: "(3)", centered: true, small: true },
      { x: 1060, y: 140, lines: ["SHOWER", "OFFICE"], small: true },
      { x: 575, y: 377, text: "CONNECTOR / VERBINDER", centered: true },
      { x: 1070, y: 376, text: "FEED HALL", centered: true, small: true },
      { x: 84, y: 585, text: "EMPTY", centered: true },
      { x: 196, y: 585, text: "EMPTY", centered: true },
      { x: 1058, y: 565, text: "UNTAGGED / SERVICE", vertical: true, small: true },
    ],
    dimensions: [
      { x: 715, y: 185, text: "48 m", vertical: true },
      { x: 248, y: 620, text: "65 m", vertical: true },
      { x: 915, y: 555, text: "48 m", vertical: true },
    ],
    receptionHelp: "Chance of usable reception in the weaker spots of the least-covered room.",
  },
  vossen: {
    id: "vossen", name: "Vossen", data: window.VOSSEN_LAYOUT_DATA,
    minGateways: window.VOSSEN_LAYOUT_DATA?.minGatewayCount ?? 16,
    maxGateways: window.VOSSEN_LAYOUT_DATA?.maxGatewayCount ?? 36,
    pixelToMetre: 0.13, physicalMode: "region-global", coverageInterestOnly: true,
    regions: VOSSEN_REGIONS, walls: [], semantics: ["Gestation"],
    coverageRects: [{ x: 35, y: 185, width: 1078, height: 480 }],
    badges: [{ regionId: "gestation", x: 500, y: 198, width: 148, label: "GESTATION" }],
    dynamicBase: true,
    shells: [{ x: 35, y: 185, width: 1078, height: 480, pattern: "gestation-grid" }],
    aisles: [{ x: 35, y: 416, width: 1078, height: 18 }],
    detailGrids: [{ x: 35, y: 185, width: 1078, height: 480, columns: 20, rows: 6 }],
    constructionLines: [
      [[35,185],[1113,185]], [[1113,185],[1113,665]], [[1113,665],[35,665]], [[35,665],[35,185]],
      [[35,416],[1113,416]], [[35,434],[1113,434]],
    ],
    serviceDetails: [],
    planLabels: [{ x: 574, y: 429, text: "CENTRAL GANG", centered: true, small: true }],
    dimensions: [{ x: 540, y: 694, text: "144 m" }, { x: 1128, y: 430, text: "62.3 m", vertical: true }],
    receptionHelp: "Chance of usable reception in the weaker parts of this single large gestation room.",
  },
  "koen-van-limpt": {
    id: "koen-van-limpt", name: "Koen van Limpt", data: window.KOEN_VAN_LIMPT_LAYOUT_DATA,
    minGateways: window.KOEN_VAN_LIMPT_LAYOUT_DATA?.minGatewayCount ?? 12,
    maxGateways: window.KOEN_VAN_LIMPT_LAYOUT_DATA?.maxGatewayCount ?? 30,
    pixelToMetre: 1 / 6.683, physicalMode: "region-global", coverageInterestOnly: true,
    regions: KOEN_VAN_LIMPT_REGIONS,
    semantics: ["Gestation", "Insemination", "Farrowing", "Gilts"],
    coverageRects: [
      { x: 35, y: 150, width: 1078, height: 211 },
      { x: 35, y: 479, width: 1078, height: 206 },
    ],
    badges: [
      { regionId: "gestation-967", x: 250, y: 162, width: 142, label: "GESTATION A" },
      { regionId: "insemination-64", x: 578, y: 162, width: 86, label: "INSEMIN.", small: true },
      { regionId: "farrowing-300", x: 820, y: 162, width: 150, label: "FARROWING" },
      { regionId: "gestation-60", x: 166, y: 488, width: 54, label: "GEST. B", small: true },
      { regionId: "gilts-52", x: 688, y: 488, width: 44, label: "GILTS", small: true },
    ],
    dynamicBase: true,
    shells: [
      { points: [[35,150],[572,150],[572,249],[606,249],[606,361],[35,361]], pattern: "gestation-grid" },
      { points: [[572,150],[670,150],[670,361],[606,361],[606,249],[572,249]], pattern: "pen-grid" },
      { x: 670, y: 150, width: 15, height: 211, corridor: true, pattern: "corridor-hatch" },
      { x: 685, y: 150, width: 428, height: 211, pattern: "farrowing-grid" },
      { x: 35, y: 479, width: 1078, height: 206, pattern: "pen-grid" },
    ],
    aisles: [
      { x: 35, y: 248, width: 537, height: 14 },
      { x: 606, y: 248, width: 64, height: 14 },
      { x: 685, y: 248, width: 428, height: 14 },
      { x: 35, y: 575, width: 1078, height: 13, corridor: true, pattern: "corridor-hatch" },
    ],
    detailGrids: [
      { x: 35, y: 150, width: 537, height: 211, columns: 11, rows: 4 },
      { x: 572, y: 150, width: 98, height: 99, columns: 4, rows: 2 },
      { x: 606, y: 249, width: 64, height: 112, columns: 3, rows: 2 },
      { x: 685, y: 150, width: 428, height: 211, columns: 13, rows: 4 },
      { x: 35, y: 479, width: 128, height: 96, columns: 4, rows: 2 },
      { x: 223, y: 479, width: 465, height: 96, columns: 16, rows: 2 },
      { x: 732, y: 479, width: 381, height: 96, columns: 13, rows: 2 },
      { x: 35, y: 588, width: 1078, height: 97, columns: 36, rows: 3 },
    ],
    constructionLines: [
      [[35,150],[572,150]], [[572,150],[670,150]], [[670,150],[670,361]],
      [[670,361],[606,361]], [[606,361],[35,361]], [[35,361],[35,150]],
      [[572,150],[572,249]], [[572,249],[606,249]], [[606,249],[606,361]],
      [[685,150],[1113,150]], [[1113,150],[1113,361]], [[1113,361],[685,361]], [[685,361],[685,150]],
      [[35,479],[1113,479]], [[1113,479],[1113,685]], [[1113,685],[35,685]], [[35,685],[35,479]],
      [[35,575],[1113,575]], [[35,588],[1113,588]],
      [[163,479],[163,575]], [[223,479],[223,575]],
      [[688,479],[688,575]], [[732,479],[732,575]],
    ],
    walls: [
      [[35,150],[1113,150]], [[1113,150],[1113,361]],
      [[1113,361],[35,361]], [[35,361],[35,150]],
      [[35,479],[1113,479]], [[1113,479],[1113,685]],
      [[1113,685],[35,685]], [[35,685],[35,479]],
    ],
    serviceDetails: [],
    planLabels: [
      { x: 677, y: 256, text: "PASSAGE", vertical: true, small: true },
      { x: 574, y: 584, text: "CENTRAL GANG", centered: true, small: true },
      { x: 574, y: 639, text: "UNTAGGED STABLES", centered: true },
    ],
    dimensions: [
      { x: 530, y: 386, text: "161.3 m" },
      { x: 20, y: 260, text: "31.6 m", vertical: true },
      { x: 193, y: 466, text: "9 m" },
      { x: 149, y: 531, text: "14.4 m", vertical: true },
      { x: 710, y: 466, text: "6.5 m" },
      { x: 674, y: 531, text: "14.4 m", vertical: true },
    ],
    receptionHelp: "Chance of usable reception in the weaker spots of the least-covered room.",
  },
};

if (!FARMS.laagveen.data || !FARMS["van-duinhoven-oss"].data || !FARMS.woensdrecht.data
    || !FARMS.willemsen.data || !FARMS.vossen.data || !FARMS["koen-van-limpt"].data) {
  throw new Error("Precomputed farm layouts are unavailable.");
}

const elements = {
  base: document.getElementById("mapBase"), dynamicBase: document.getElementById("dynamicFarmBase"),
  overlaySvg: document.getElementById("mapOverlay"), canvas: document.getElementById("coverageCanvas"),
  planTitle: document.getElementById("plan-title"), farmSelect: document.getElementById("farmSelect"),
  gatewayRangeText: document.getElementById("gatewayRangeText"), receptionMetricHelp: document.getElementById("receptionMetricHelp"),
  gatewayLayer: document.getElementById("gatewayLayer"), distanceLayer: document.getElementById("gatewayDistanceLayer"),
  distanceLabelLayer: document.getElementById("gatewayDistanceLabelLayer"), focusLayer: document.getElementById("focusDimLayer"),
  overlay: document.querySelector(".map-overlay"), gatewayList: document.getElementById("gatewayList"),
  gatewayCount: document.getElementById("gatewayCount"), decrease: document.getElementById("decreaseGateway"),
  increase: document.getElementById("increaseGateway"), wallLoss: document.getElementById("wallLoss"),
  wallLossValue: document.getElementById("wallLossValue"), wallSummary: document.getElementById("wallSummary"),
  showAllDistances: document.getElementById("showAllDistances"), showCoverage: document.getElementById("showCoverage"),
  showWalls: document.getElementById("showWalls"), showRooms: document.getElementById("showRooms"),
  walls: document.getElementById("mainWalls"), roomBoundaries: document.getElementById("roomBoundaryLayer"),
  reset: document.getElementById("resetButton"), activeGatewayCount: document.getElementById("activeGatewayCount"),
  recommendationCard: document.getElementById("recommendationCard"), currentGatewayTitle: document.getElementById("currentGatewayTitle"),
  recommendationTitle: document.getElementById("recommendationTitle"), recommendationText: document.getElementById("recommendationText"),
  oneAnchorValue: document.getElementById("oneAnchorValue"),
  roomTypeValue: document.getElementById("roomTypeValue"), oneAnchorBest: document.getElementById("oneAnchorBest"),
  roomTypeBest: document.getElementById("roomTypeBest"),
  roomTypeMetricBlock: document.getElementById("roomTypeMetricBlock"), roomTypeMetricHelp: document.getElementById("roomTypeMetricHelp"),
  countCurveNote: document.getElementById("countCurveNote"),
  oneAnchorComparison: document.getElementById("oneAnchorComparison"),
  roomTypeComparison: document.getElementById("roomTypeComparison"),
  capacityMetricBlock: document.getElementById("capacityMetricBlock"), capacityLoadValue: document.getElementById("capacityLoadValue"),
  capacityLoadStatus: document.getElementById("capacityLoadStatus"), capacityMetricHelp: document.getElementById("capacityMetricHelp"),
};

elements.gatewayLayer.before(elements.roomBoundaries, elements.walls, elements.focusLayer, elements.distanceLayer);
elements.gatewayLayer.after(elements.distanceLabelLayer);

let hoveredGatewayId = null;
let renderFrame = null;

function farm() { return FARMS[elements.farmSelect.value] || FARMS.laagveen; }
function farmData() { return farm().data; }
function gatewayRange() { return { min: farm().minGateways, max: farm().maxGateways }; }
function recommendedCount() { return farmData().recommendedGatewayCount; }

function clampGatewayCount(value) {
  const parsed = Number.parseInt(value, 10);
  const { min, max } = gatewayRange();
  if (!Number.isFinite(parsed)) return recommendedCount();
  return Math.min(max, Math.max(min, parsed));
}

function currentLayout() { return farmData().layouts[String(clampGatewayCount(elements.gatewayCount.value))]; }
function activeGateways() { return farm().geometryPending ? [] : currentLayout().gateways; }
function regionById(id) { return farm().regions.find((region) => region.id === id); }
function pointInPolygon(x, y, points) {
  let inside = false;
  for (let index = 0, previous = points.length - 1; index < points.length; previous = index, index += 1) {
    const [x1, y1] = points[index], [x2, y2] = points[previous];
    const crosses = ((y1 > y) !== (y2 > y)) && x < (x2 - x1) * (y - y1) / (y2 - y1) + x1;
    if (crosses) inside = !inside;
  }
  return inside;
}
function regionContains(region, x, y) {
  return region.points ? pointInPolygon(x, y, region.points) : x >= region.x0 && x <= region.x1 && y >= region.y0 && y <= region.y1;
}
function regionAt(x, y) { return farm().regions.find((region) => regionContains(region, x, y)) || null; }
function insideBuilding(x, y) { return farm().coverageRects.some((rect) => x >= rect.x && x <= rect.x + rect.width && y >= rect.y && y <= rect.y + rect.height); }

function createSvgElement(name, attributes = {}) {
  const node = document.createElementNS(SVG_NS, name);
  for (const [key, value] of Object.entries(attributes)) if (value !== undefined) node.setAttribute(key, String(value));
  return node;
}

function shapeElement(item, attributes = {}) {
  if (item.points) return createSvgElement("polygon", { ...attributes, points: item.points.map((point) => point.join(",")).join(" ") });
  return createSvgElement("rect", { ...attributes, x: item.x ?? item.x0, y: item.y ?? item.y0,
    width: item.width ?? item.x1 - item.x0, height: item.height ?? item.y1 - item.y0 });
}

function renderDynamicBase() {
  const current = farm();
  elements.dynamicBase.replaceChildren();
  elements.base.classList.toggle("dynamic-farm", current.dynamicBase);
  if (!current.dynamicBase) return;
  elements.dynamicBase.appendChild(createSvgElement("rect", { width: MAP_WIDTH, height: MAP_HEIGHT, fill: "#f7f9f9" }));
  for (const shell of current.shells) {
    const shellClass = shell.corridor ? "corridor-strip" : shell.service ? "service-strip" : "building-shell";
    elements.dynamicBase.appendChild(shapeElement(shell, { class: shellClass,
      style: shell.pattern ? `fill:url(#${shell.pattern})` : undefined }));
  }
  for (const aisle of current.aisles) elements.dynamicBase.appendChild(createSvgElement("rect", { class: aisle.corridor ? "corridor-strip" : "aisle",
    x: aisle.x, y: aisle.y, width: aisle.width, height: aisle.height,
    style: aisle.pattern ? `fill:url(#${aisle.pattern})` : undefined }));
  const gridDetails = createSvgElement("g", { class: "plan-grid-details", "aria-hidden": "true" });
  for (const grid of current.detailGrids || []) {
    for (let column = 1; column < grid.columns; column += 1) {
      const x = grid.x + grid.width * column / grid.columns;
      gridDetails.appendChild(createSvgElement("line", { x1: x, y1: grid.y, x2: x, y2: grid.y + grid.height }));
    }
    for (let row = 1; row < grid.rows; row += 1) {
      const y = grid.y + grid.height * row / grid.rows;
      gridDetails.appendChild(createSvgElement("line", { x1: grid.x, y1: y, x2: grid.x + grid.width, y2: y }));
    }
  }
  elements.dynamicBase.appendChild(gridDetails);
  for (const region of current.regions) {
    const fill = region.semantic === "Gestation" ? "url(#gestation-grid)" : region.semantic === "Farrowing" ? "url(#farrowing-grid)" : undefined;
    elements.dynamicBase.appendChild(shapeElement(region, { class: `target-area ${region.semantic.toLowerCase()}`, fill }));
  }
  const construction = createSvgElement("g", { class: "construction-lines", "aria-hidden": "true" });
  for (const [start, end] of current.constructionLines || []) {
    construction.appendChild(createSvgElement("line", { x1: start[0], y1: start[1], x2: end[0], y2: end[1] }));
  }
  elements.dynamicBase.appendChild(construction);
  const serviceDetails = createSvgElement("g", { class: "service-details", "aria-hidden": "true" });
  for (const item of current.serviceDetails || []) {
    serviceDetails.appendChild(createSvgElement(item.type, Object.fromEntries(Object.entries(item).filter(([key]) => key !== "type"))));
  }
  elements.dynamicBase.appendChild(serviceDetails);
  const labels = createSvgElement("g", { class: "floor-labels", "aria-hidden": "true" });
  for (const item of current.planLabels || []) {
    const labelClass = `context-label${item.vertical ? " vertical" : ""}${item.small ? " small" : ""}`;
    if (item.lines?.length) {
      item.lines.forEach((line, index) => {
        const label = createSvgElement("text", { class: labelClass, x: item.x, y: item.y + index * 13, "text-anchor": "middle" });
        label.textContent = line;
        labels.appendChild(label);
      });
    } else {
      const label = createSvgElement("text", { class: labelClass, x: item.x, y: item.y,
        "text-anchor": item.centered ? "middle" : undefined });
      label.textContent = item.text;
      labels.appendChild(label);
    }
  }
  for (const item of current.dimensions) {
    const label = createSvgElement("text", { class: `dimension${item.vertical ? " vertical" : ""}`, x: item.x, y: item.y });
    label.textContent = item.text;
    labels.appendChild(label);
  }
  elements.dynamicBase.appendChild(labels);
}

function renderRoomBoundaries() {
  elements.roomBoundaries.replaceChildren();
  const halos = createSvgElement("g", { class: "room-boundary-halos", "aria-hidden": "true" });
  const lines = createSvgElement("g", { class: "room-boundary-lines", "aria-hidden": "true" });
  for (const region of farm().regions) {
    halos.appendChild(shapeElement(region));
    lines.appendChild(shapeElement(region));
  }
  elements.roomBoundaries.append(halos, lines);
  const badges = createSvgElement("g", { class: "room-badges", "aria-hidden": "true" });
  for (const item of farm().badges) {
    const region = regionById(item.regionId);
    const transform = `translate(${item.x} ${item.y})${item.rotate ? ` rotate(${item.rotate})` : ""}`;
    const height = item.height || 31, stacked = Boolean(item.labelLines?.length);
    const group = createSvgElement("g", { class: `room-badge ${region.semantic.toLowerCase()}${item.small ? " compact-label" : ""}${stacked ? " stacked-label" : ""}`, transform });
    group.appendChild(createSvgElement("rect", { class: "badge-bg", width: item.width, height, rx: 7 }));
    group.appendChild(createSvgElement("rect", { class: "badge-accent", width: 8, height, rx: 4 }));
    if (stacked) {
      item.labelLines.forEach((line, index) => {
        const label = createSvgElement("text", { x: (item.width + 8) / 2, y: 17 + index * 15, "text-anchor": "middle" });
        label.textContent = line;
        group.appendChild(label);
      });
    } else {
      const label = createSvgElement("text", { x: 19, y: 21 });
      label.textContent = item.label;
      group.appendChild(label);
    }
    badges.appendChild(group);
  }
  elements.roomBoundaries.appendChild(badges);
}

function renderWalls() {
  elements.walls.replaceChildren();
  for (const [start, end] of farm().walls) {
    elements.walls.appendChild(createSvgElement("line", { x1: start[0], y1: start[1], x2: end[0], y2: end[1] }));
  }
}

function renderFarmPlan() {
  elements.planTitle.textContent = `${farm().name} floor plan`;
  elements.base.setAttribute("aria-label", `Redrawn floor plan of the ${farm().name} farm`);
  elements.overlaySvg.setAttribute("aria-label", `Main walls and gateway positions for ${farm().name}`);
  renderDynamicBase();
  renderRoomBoundaries();
  renderWalls();
  document.querySelectorAll(".room-signal-key[data-semantic]").forEach((key) => { key.hidden = !farm().semantics.includes(key.dataset.semantic); });
}

function segmentIntersection(a, b, c, d) {
  const rX = b[0] - a[0], rY = b[1] - a[1], sX = d[0] - c[0], sY = d[1] - c[1];
  const denominator = rX * sY - rY * sX;
  if (Math.abs(denominator) < 1e-8) return false;
  const cax = c[0] - a[0], cay = c[1] - a[1];
  const t = (cax * sY - cay * sX) / denominator, u = (cax * rY - cay * rX) / denominator;
  return t > 0.002 && t < 0.998 && u >= 0 && u <= 1;
}

function countWallCrossings(x1, y1, x2, y2) {
  return farm().walls.reduce((count, [start, end]) => count + (segmentIntersection([x1, y1], [x2, y2], start, end) ? 1 : 0), 0);
}

function normalizedLocalMetres(item, x, y) {
  return [
    (x - item.x0) * item.widthM / (item.x1 - item.x0),
    (y - item.y0) * item.heightM / (item.y1 - item.y0),
  ];
}

function physicalPoint(x, y, preferredRegion = null) {
  const current = farm(), region = preferredRegion || regionAt(x, y);
  if (region && current.physicalMode === "region-global") {
    const [localX, localY] = normalizedLocalMetres(region, x, y);
    return [region.globalX0M + localX, region.globalY0M + localY];
  }
  if (region && current.physicalMode === "region-centred") {
    const [localX, localY] = normalizedLocalMetres(region, x, y);
    const scale = current.referencePixelsPerMetre;
    const centreX = (region.x0 + region.x1) / (2 * scale);
    const centreY = (region.y0 + region.y1) / (2 * scale);
    return [centreX + localX - region.widthM / 2, centreY + localY - region.heightM / 2];
  }
  if (!region && current.physicalMode === "region-global") {
    const block = current.physicalBlocks?.find((item) => x >= item.x0 && x <= item.x1 && y >= item.y0 && y <= item.y1);
    if (block) {
      const [localX, localY] = normalizedLocalMetres(block, x, y);
      return [block.globalX0M + localX, block.globalY0M + localY];
    }
  }
  return [x * current.pixelToMetre, y * current.pixelToMetre];
}

function signalDbm(x, y, gateway, wallLossDb) {
  const localRegion = regionAt(x, y), gatewayRegion = regionById(gateway.regionId);
  const [xM, yM] = physicalPoint(x, y, localRegion);
  const [gatewayXM, gatewayYM] = physicalPoint(gateway.x, gateway.y, gatewayRegion);
  const dx = xM - gatewayXM, dy = yM - gatewayYM;
  const heightDeltaM = Number(farmData().mountingModel?.verticalSeparationM ?? DEFAULT_GATEWAY_HEIGHT_DELTA_M);
  const distanceM = Math.sqrt(dx * dx + dy * dy + heightDeltaM ** 2);
  return -36.5 - 22 * Math.log10(Math.max(distanceM, 1))
    - countWallCrossings(x, y, gateway.x, gateway.y) * wallLossDb - (localRegion ? localRegion.clutter : 1.5);
}

function clamp(value, minimum, maximum) { return Math.min(maximum, Math.max(minimum, value)); }

function dominantRoomSignal(x, y, gateways, wallLossDb) {
  const strongest = Object.fromEntries(farm().semantics.map((semantic) => [semantic, -120]));
  for (const gateway of gateways) strongest[gateway.semantic] = Math.max(strongest[gateway.semantic], signalDbm(x, y, gateway, wallLossDb));
  const ranked = Object.entries(strongest).sort((left, right) => right[1] - left[1]);
  return { room: ranked[0][0], rssi: ranked[0][1], margin: ranked[1] ? ranked[0][1] - ranked[1][1] : 12 };
}

function dominantRoomColour(room, rssi, margin) {
  const base = ROOM_COLOURS[room];
  const strength = clamp((rssi + 94) / 36, 0, 1), ambiguity = 1 - clamp(margin / 6, 0, 1);
  const whiteMix = 0.78 - strength * 0.64;
  let colour = base.map((channel) => Math.round(channel * (1 - whiteMix) + 250 * whiteMix));
  const neutral = [133, 145, 141], neutralMix = ambiguity * 0.35;
  colour = colour.map((channel, index) => Math.round(channel * (1 - neutralMix) + neutral[index] * neutralMix));
  return [...colour, 0.38 + strength * 0.30];
}

function drawCoverage() {
  const context = elements.canvas.getContext("2d", { alpha: true });
  context.clearRect(0, 0, MAP_WIDTH, MAP_HEIGHT);
  if (!elements.showCoverage.checked) { elements.canvas.style.opacity = "0"; return; }
  elements.canvas.style.opacity = "1";
  const gateways = activeGateways(), wallLossDb = Number(elements.wallLoss.value), cell = 9;
  for (let y = 0; y < MAP_HEIGHT; y += cell) {
    for (let x = 0; x < MAP_WIDTH; x += cell) {
      const centreX = x + cell / 2, centreY = y + cell / 2;
      if (!insideBuilding(centreX, centreY) || (farm().coverageInterestOnly && !regionAt(centreX, centreY))) continue;
      const dominant = dominantRoomSignal(centreX, centreY, gateways, wallLossDb);
      const [red, green, blue, alpha] = dominantRoomColour(dominant.room, dominant.rssi, dominant.margin);
      context.fillStyle = `rgba(${red}, ${green}, ${blue}, ${alpha})`;
      context.fillRect(x, y, cell + 1, cell + 1);
    }
  }
}

function gatewayNumber(gateway) { return Number.parseInt(gateway.id.replace(/\D/g, ""), 10) || 0; }

function polygonAxisBounds(region, gateway, axis) {
  if (!region.points) return axis === "horizontal" ? [region.x0, region.x1] : [region.y0, region.y1];
  const constant = axis === "horizontal" ? gateway.y : gateway.x, intersections = [];
  for (let index = 0; index < region.points.length; index += 1) {
    const start = region.points[index], end = region.points[(index + 1) % region.points.length];
    const first = axis === "horizontal" ? start[1] : start[0], second = axis === "horizontal" ? end[1] : end[0];
    if ((first <= constant && constant < second) || (second <= constant && constant < first)) {
      const ratio = (constant - first) / (second - first);
      intersections.push((axis === "horizontal" ? start[0] : start[1])
        + ratio * ((axis === "horizontal" ? end[0] : end[1]) - (axis === "horizontal" ? start[0] : start[1])));
    }
  }
  return intersections.length >= 2 ? [Math.min(...intersections), Math.max(...intersections)]
    : axis === "horizontal" ? [region.x0, region.x1] : [region.y0, region.y1];
}

function measurementFor(gateway, axis) {
  const region = regionById(gateway.regionId), order = gatewayNumber(gateway);
  if (axis === "horizontal") {
    const [minimum, maximum] = polygonAxisBounds(region, gateway, axis);
    const first = gateway.x - minimum, second = maximum - gateway.x;
    const end = (Math.abs(first - second) < 0.5 ? order % 2 === 1 : first < second) ? minimum : maximum;
    return { x1: gateway.x, y1: gateway.y, x2: end, y2: gateway.y,
      distanceM: Math.abs(end - gateway.x) * region.widthM / (region.x1 - region.x0),
      labelX: (gateway.x + end) / 2, labelY: gateway.y + (order % 2 === 0 ? 13 : -8), axis: "horizontal", textAnchor: "middle" };
  }
  const [minimum, maximum] = polygonAxisBounds(region, gateway, axis);
  const first = gateway.y - minimum, second = maximum - gateway.y;
  const end = (Math.abs(first - second) < 0.5 ? order % 2 === 1 : first < second) ? minimum : maximum;
  const left = gateway.x > (region.x0 + region.x1) / 2;
  return { x1: gateway.x, y1: gateway.y, x2: gateway.x, y2: end,
    distanceM: Math.abs(end - gateway.y) * region.heightM / (region.y1 - region.y0),
    labelX: gateway.x + (left ? -12 : 12), labelY: (gateway.y + end) / 2,
    axis: "vertical", textAnchor: left ? "end" : "start" };
}

function appendMeasurement(lineGroup, labelGroup, measurement) {
  const lineAttributes = { x1: measurement.x1, y1: measurement.y1, x2: measurement.x2, y2: measurement.y2 };
  lineGroup.appendChild(createSvgElement("line", { ...lineAttributes, class: "distance-halo" }));
  lineGroup.appendChild(createSvgElement("line", { ...lineAttributes, class: "distance-line" }));
  const cap = measurement.axis === "horizontal"
    ? { x1: measurement.x2, y1: measurement.y2 - 5, x2: measurement.x2, y2: measurement.y2 + 5 }
    : { x1: measurement.x2 - 5, y1: measurement.y2, x2: measurement.x2 + 5, y2: measurement.y2 };
  lineGroup.appendChild(createSvgElement("line", { ...cap, class: "distance-cap" }));
  const label = createSvgElement("text", { class: "distance-label", x: measurement.labelX, y: measurement.labelY, "text-anchor": measurement.textAnchor });
  label.textContent = `${measurement.distanceM.toFixed(1)} m`;
  labelGroup.appendChild(label);
}

function appendDistanceGuide(gateway) {
  const attributes = { class: `distance-guide room-${gateway.semantic.toLowerCase()} hover-mode`, "data-gateway-id": gateway.id };
  const lines = createSvgElement("g", attributes), labels = createSvgElement("g", attributes);
  appendMeasurement(lines, labels, measurementFor(gateway, "horizontal"));
  appendMeasurement(lines, labels, measurementFor(gateway, "vertical"));
  elements.distanceLayer.appendChild(lines); elements.distanceLabelLayer.appendChild(labels);
}

function appendAllDistanceMeasurement(lineGroup, labelGroup, gateway, measurement, indexInRegion) {
  const lane = (indexInRegion % 3 - 1) * 6;
  let points, cap, labelX, labelY, textAnchor;
  if (measurement.axis === "horizontal") {
    const lineY = gateway.y + lane;
    points = `${gateway.x},${gateway.y} ${gateway.x},${lineY} ${measurement.x2},${lineY}`;
    cap = { x1: measurement.x2, y1: lineY - 5, x2: measurement.x2, y2: lineY + 5 };
    labelX = (gateway.x + measurement.x2) / 2; labelY = lineY + (lane >= 0 ? 14 : -8); textAnchor = "middle";
  } else {
    const lineX = gateway.x + lane;
    points = `${gateway.x},${gateway.y} ${lineX},${gateway.y} ${lineX},${measurement.y2}`;
    cap = { x1: lineX - 5, y1: measurement.y2, x2: lineX + 5, y2: measurement.y2 };
    labelX = lineX + (lane > 0 ? 9 : -9); labelY = (gateway.y + measurement.y2) / 2; textAnchor = lane > 0 ? "start" : "end";
  }
  lineGroup.appendChild(createSvgElement("polyline", { points, class: "all-distance-halo" }));
  lineGroup.appendChild(createSvgElement("polyline", { points, class: "all-distance-line" }));
  lineGroup.appendChild(createSvgElement("line", { ...cap, class: "all-distance-cap" }));
  const label = createSvgElement("text", { class: "all-distance-label", x: labelX, y: labelY, "text-anchor": textAnchor,
    "data-axis": measurement.axis,
    "data-shift-direction": measurement.axis === "horizontal" ? (labelY < gateway.y + lane ? -1 : 1) : (textAnchor === "start" ? 1 : -1) });
  label.textContent = `${measurement.distanceM.toFixed(1)} m`; labelGroup.appendChild(label);
}

function appendAllDistanceSummary(gateway, indexInRegion) {
  const attributes = { class: `distance-guide room-${gateway.semantic.toLowerCase()} all-distance-summary`, "data-gateway-id": gateway.id };
  const lines = createSvgElement("g", attributes), labels = createSvgElement("g", attributes);
  appendAllDistanceMeasurement(lines, labels, gateway, measurementFor(gateway, "horizontal"), indexInRegion);
  appendAllDistanceMeasurement(lines, labels, gateway, measurementFor(gateway, "vertical"), indexInRegion);
  elements.distanceLayer.appendChild(lines); elements.distanceLabelLayer.appendChild(labels);
}

function boxesOverlap(a, b, padding = 3) {
  return a.x < b.x + b.width + padding && a.x + a.width + padding > b.x && a.y < b.y + b.height + padding && a.y + a.height + padding > b.y;
}

function badgeBounds() {
  return farm().badges.map((item) => {
    const height = item.height || 31;
    return { x: item.rotate ? item.x - height : item.x, y: item.rotate ? item.y - item.width : item.y,
      width: item.rotate ? height : item.width, height: item.rotate ? item.width : height };
  });
}

function resolveAllDistanceLabelCollisions() {
  const placed = [...badgeBounds(), ...activeGateways().map((gateway) => ({ x: gateway.x - 19, y: gateway.y - 19, width: 38, height: 38 }))];
  elements.distanceLabelLayer.querySelectorAll(".all-distance-label").forEach((label) => {
    const axis = label.dataset.axis, direction = Number(label.dataset.shiftDirection) || 1;
    const baseX = Number(label.getAttribute("x")), baseY = Number(label.getAttribute("y"));
    const primaryOffsets = [0, direction, -direction, 2 * direction, -2 * direction, 3 * direction, -3 * direction, 4 * direction, -4 * direction, 5 * direction, -5 * direction, 6 * direction, -6 * direction];
    const secondaryOffsets = [0, -1, 1, -2, 2];
    let bounds = label.getBBox(), resolved = false;
    for (const primary of primaryOffsets) {
      for (const secondary of secondaryOffsets) {
        const x = axis === "horizontal" ? baseX + secondary * 16 : baseX + primary * 14;
        const y = axis === "horizontal" ? baseY + primary * 12 : baseY + secondary * 12;
        label.setAttribute("x", String(x)); label.setAttribute("y", String(y)); bounds = label.getBBox();
        const inside = bounds.x >= 4 && bounds.y >= 4 && bounds.x + bounds.width <= MAP_WIDTH - 4 && bounds.y + bounds.height <= MAP_HEIGHT - 4;
        if (inside && !placed.some((other) => boxesOverlap(bounds, other))) { resolved = true; break; }
      }
      if (resolved) break;
    }
    placed.push(bounds);
  });
}

function addAllDistanceLabelBackgrounds() {
  elements.distanceLabelLayer.querySelectorAll(".all-distance-label").forEach((label) => {
    const bounds = label.getBBox();
    label.parentNode.insertBefore(createSvgElement("rect", { class: "all-distance-label-bg", x: bounds.x - 3, y: bounds.y - 2,
      width: bounds.width + 6, height: bounds.height + 4, rx: 3 }), label);
  });
}

function renderFocusState(gateway) {
  elements.focusLayer.replaceChildren(); elements.overlay.classList.toggle("has-gateway-focus", Boolean(gateway));
  elements.gatewayLayer.querySelectorAll(".gateway-marker").forEach((marker) => {
    marker.classList.toggle("is-focus-target", Boolean(gateway) && marker.dataset.gatewayId === gateway.id);
    marker.classList.toggle("is-room-peer", Boolean(gateway) && marker.dataset.regionId === gateway.regionId && marker.dataset.gatewayId !== gateway.id);
  });
  if (!gateway) return;
  const region = regionById(gateway.regionId), padding = 4;
  if (region.points) {
    elements.focusLayer.appendChild(shapeElement(region, { class: "focus-dim" }));
  } else {
    elements.focusLayer.appendChild(createSvgElement("rect", { class: "focus-dim", x: region.x0 - padding, y: region.y0 - padding,
      width: region.x1 - region.x0 + padding * 2, height: region.y1 - region.y0 + padding * 2 }));
  }
}

function renderDistanceGuides() {
  elements.distanceLayer.replaceChildren(); elements.distanceLabelLayer.replaceChildren();
  const gateways = activeGateways();
  if (elements.showAllDistances.checked) {
    renderFocusState(null); elements.gatewayLayer.after(elements.distanceLayer);
    const regionCounts = new Map();
    gateways.forEach((gateway) => { const index = regionCounts.get(gateway.regionId) || 0; appendAllDistanceSummary(gateway, index); regionCounts.set(gateway.regionId, index + 1); });
    resolveAllDistanceLabelCollisions(); addAllDistanceLabelBackgrounds(); return;
  }
  const hovered = gateways.find((gateway) => gateway.id === hoveredGatewayId);
  renderFocusState(hovered || null); elements.gatewayLayer.before(elements.distanceLayer); if (hovered) appendDistanceGuide(hovered);
}

function setHoveredGateway(id) { if (!elements.showAllDistances.checked) { hoveredGatewayId = id; renderDistanceGuides(); } }
function clearHoveredGateway(id) { if (!elements.showAllDistances.checked && hoveredGatewayId === id) { hoveredGatewayId = null; renderDistanceGuides(); } }

function renderGatewayMarkers() {
  elements.gatewayLayer.replaceChildren();
  for (const gateway of activeGateways()) {
    const displayRegion = regionById(gateway.regionId)?.name || gateway.region;
    const group = createSvgElement("g", { class: `gateway-marker room-${gateway.semantic.toLowerCase()}`,
      transform: `translate(${gateway.x} ${gateway.y})`, tabindex: "0", role: "img",
      "aria-label": `${gateway.id}, ${displayRegion}. Focus or hover to show distances to the nearest room boundaries.`,
      "data-gateway-id": gateway.id, "data-region-id": gateway.regionId });
    group.appendChild(createSvgElement("circle", { class: "halo", r: 13 }));
    group.appendChild(createSvgElement("circle", { class: "core", r: 10 }));
    const text = createSvgElement("text", { x: 0, y: 0 }); text.textContent = gateway.id; group.appendChild(text);
    group.addEventListener("mouseenter", () => setHoveredGateway(gateway.id)); group.addEventListener("mouseleave", () => clearHoveredGateway(gateway.id));
    group.addEventListener("focus", () => setHoveredGateway(gateway.id)); group.addEventListener("blur", () => clearHoveredGateway(gateway.id));
    elements.gatewayLayer.appendChild(group);
  }
}

function renderGatewayList() {
  elements.gatewayList.replaceChildren();
  for (const gateway of activeGateways()) {
    const region = regionById(gateway.regionId);
    const displayRegion = region?.name || gateway.region;
    const assignedSows = Math.round(gateway.assignedSows);
    const row = document.createElement("div"); row.className = "gateway-item"; row.dataset.gatewayId = gateway.id;
    row.innerHTML = `<span class="gateway-id room-${gateway.semantic.toLowerCase()}">${gateway.id}</span>
      <span class="gateway-copy"><strong>${displayRegion}</strong><span>Room grid: ${Number(gateway.xM.toFixed(2))} m × ${Number(gateway.yM.toFixed(2))} m · ≈${assignedSows} sows</span></span>
      <span class="gateway-antenna">${gateway.antenna}</span>`;
    elements.gatewayList.appendChild(row);
  }
}

function bestMetrics() {
  const scores = Object.values(farmData().layouts).map(layout => layout.metrics);
  return { one: Math.max(...scores.map(s => s.one)), room: Math.max(...scores.map(s => s.roomOverall)) };
}

function updateRecommendation(count) {
  const best = recommendedCount();
  const card = elements.recommendationCard;
  card.classList.remove("optimal", "under", "over");
  if (farm().geometryPending) {
    card.classList.add("under");
    elements.currentGatewayTitle.textContent = "Floor plan review";
    elements.recommendationTitle.textContent = "Calculation paused";
    elements.recommendationText.textContent = "Gateway locations will be recalculated after the corrected room geometry is approved.";
    document.getElementById("countCurve").replaceChildren();
    document.getElementById("countCurveValue").textContent = "";
    return;
  }
  card.classList.add(count === best ? "optimal" : count < best ? "under" : "over");
  elements.currentGatewayTitle.textContent = `${count} gateways`;
  elements.recommendationTitle.textContent = `${best} gateways`;
  const data = farmData();
  elements.countCurveNote.textContent = data.roomIdentificationApplicable === false
    ? "This single-room score compares reception across both radio ranges. Green points meet the 100-sow target."
    : "The score averages reception and room identification across both radio ranges. Green points meet the 100-sow target.";
  const selected = currentLayout();
  const records = Object.values(data.layouts);
  const threshold = data.minimumGainPerGateway;
  const bestScore = data.layouts[String(best)].evaluation.radioScore;
  if (count === best) {
    const slopes = records.filter(l => l.gatewayCount > best && l.metrics.capacityTargetMet)
      .map(l => (l.evaluation.radioScore - bestScore) / (l.gatewayCount - best));
    const gain = Math.max(0, ...slopes);
    elements.recommendationText.textContent = slopes.length
      ? `Larger plans that meet the load target gain at most ${gain.toFixed(2)} performance points per extra gateway on average. The budget threshold is ${threshold}.`
      : "This is the highest tested count that meets the gateway load target.";
  } else {
    const delta = selected.evaluation.radioScore - bestScore;
    const n = Math.abs(count - best);
    const performance = Math.abs(delta) < 0.005 ? "The combined score is effectively the same."
      : `The combined score is ${Math.abs(delta).toFixed(2)} points ${delta < 0 ? "lower" : "higher"}.`;
    elements.recommendationText.textContent = `${n} ${n === 1 ? "gateway" : "gateways"} ${count < best ? "fewer" : "more"} than the best balance. ${performance}`
      + (selected.metrics.capacityTargetMet ? "" : " The busiest gateway exceeds the load target.");
  }
  drawCountCurve(records, count, best);
}

function drawCountCurve(records, count, best) {
  const svg = document.getElementById("countCurve");
  const layouts = [...records].sort((a, b) => a.gatewayCount - b.gatewayCount);
  const scores = layouts.map(l => l.evaluation.radioScore);
  const lo = Math.floor(Math.min(...scores));
  const hi = Math.max(lo + 1, Math.ceil(Math.max(...scores)));
  const minCount = layouts[0].gatewayCount, maxCount = layouts[layouts.length - 1].gatewayCount;
  const x = n => 30 + (n - minCount) * 250 / Math.max(1, maxCount - minCount);
  const y = v => 77 - (v - lo) * 65 / (hi - lo);
  const add = (type, attrs, label) => {
    const el = createSvgElement(type, attrs);
    if (label !== undefined) el.textContent = label;
    svg.appendChild(el);
    return el;
  };
  svg.replaceChildren();
  for (const level of [lo, hi]) {
    add("line", {x1:30, x2:280, y1:y(level), y2:y(level), stroke:"#b4c6c4"});
    add("text", {x:24, y:y(level)+4, "text-anchor":"end"}, level);
  }
  add("polyline", {points:layouts.map(l => `${x(l.gatewayCount)},${y(l.evaluation.radioScore)}`).join(" "),
    fill:"none", stroke:"#687b78", "stroke-width":1.4});
  for (const layout of layouts) {
    const n = layout.gatewayCount, cx = x(n), cy = y(layout.evaluation.radioScore);
    if (n === count) add("circle", {cx, cy, r:5.5, fill:"none", stroke:"#172f39", "stroke-width":1.5});
    const dot = add("circle", {cx, cy, r:n === best ? 3.8 : 2.7, fill:layout.metrics.capacityTargetMet ? "#26704d" : "#9ba6a5"});
    const title = createSvgElement("title", {});
    title.textContent = `${n} gateways · ${layout.evaluation.radioScore.toFixed(2)} points`;
    dot.appendChild(title);
  }
  for (const n of [minCount, maxCount]) add("text", {x:x(n), y:95, "text-anchor":"middle"}, n);
  add("text", {x:155, y:95, "text-anchor":"middle"}, "Gateways");
  document.getElementById("countCurveValue").textContent = `${count} gateways · ${currentLayout().evaluation.radioScore.toFixed(2)} out of 100 points`;
}

function setMetric(valueElement, bestElement, comparisonElement, value, best, digits = 0) {
  valueElement.textContent = `${Number(value).toFixed(digits)}%`; bestElement.textContent = `${Number(best).toFixed(digits)}%`;
  comparisonElement.textContent = value < best ? "<" : value > best ? ">" : "=";
}

function updateDecision() {
  if (farm().geometryPending) {
    for (const element of [elements.oneAnchorValue, elements.roomTypeValue]) element.textContent = "—";
    for (const element of [elements.oneAnchorBest, elements.roomTypeBest]) element.textContent = "pending";
    for (const element of [elements.oneAnchorComparison, elements.roomTypeComparison]) element.textContent = "";
    elements.capacityMetricBlock.hidden = true;
    return;
  }
  const score = currentLayout().metrics, best = bestMetrics();
  setMetric(elements.oneAnchorValue, elements.oneAnchorBest, elements.oneAnchorComparison, score.one, best.one);
  const roomTypeApplicable = farmData().roomIdentificationApplicable !== false;
  elements.roomTypeMetricBlock.classList.toggle("not-applicable", !roomTypeApplicable);
  if (roomTypeApplicable) {
    setMetric(elements.roomTypeValue, elements.roomTypeBest, elements.roomTypeComparison, score.roomOverall, best.room, 1);
    elements.roomTypeMetricHelp.textContent = "Modeled accuracy from the tag’s signal history, including difficult corners where another room type has the stronger signal.";
  } else {
    elements.roomTypeValue.textContent = "N/A";
    elements.roomTypeBest.textContent = "N/A";
    elements.roomTypeComparison.textContent = "";
    elements.roomTypeMetricHelp.textContent = "Not applicable: this plan contains only one tagged room type.";
  }
  const capacity = farmData().capacityModel;
  elements.capacityMetricBlock.hidden = !capacity;
  if (capacity) {
    const load = Number(score.capacityLoad);
    elements.capacityMetricBlock.classList.toggle("capacity-warning", !score.capacityTargetMet && score.capacityHardMet);
    elements.capacityMetricBlock.classList.toggle("capacity-over", !score.capacityHardMet);
    elements.capacityLoadValue.textContent = `${load.toFixed(load % 1 ? 1 : 0)} sows`;
    elements.capacityLoadStatus.textContent = score.capacityTargetMet
      ? `(≤ ${capacity.targetSowsPerGateway} target)`
      : score.capacityHardMet
        ? `(> ${capacity.targetSowsPerGateway} target)`
        : `(> ${capacity.maximumSowsPerGateway} limit)`;
    elements.capacityMetricHelp.textContent = "Estimated sows served by the busiest gateway when tags use the strongest signal in their room. Normal target ≈100, equipment limit 150.";
  }
}

function updateOverlayControls() {
  const loss = Number(elements.wallLoss.value); elements.wallLossValue.textContent = `${loss} dB`;
  const gatewayHeight = Number(farmData().mountingModel?.gatewayHeightM ?? 2.25);
  const hasWalls = farm().walls.length > 0;
  const wallText = !hasWalls ? "No main walls modeled" : loss === 0 ? "Main-wall attenuation disabled" : `Main walls: assume ${loss} dB loss per crossing`;
  elements.wallSummary.textContent = `Gateway height: assume ${gatewayHeight.toFixed(2).replace(/0$/, "")} m · ${wallText}`;
  elements.walls.style.opacity = elements.showWalls.checked ? "1" : "0"; elements.roomBoundaries.style.opacity = elements.showRooms.checked ? "1" : "0";
  elements.showWalls.disabled = !hasWalls;
  elements.wallLoss.disabled = !hasWalls;
}

function updateAll() {
  const count = clampGatewayCount(elements.gatewayCount.value); elements.gatewayCount.value = String(count);
  elements.activeGatewayCount.textContent = farm().geometryPending ? "—" : String(count);
  hoveredGatewayId = null; updateRecommendation(count); updateDecision();
  updateOverlayControls(); renderGatewayMarkers(); renderGatewayList(); renderDistanceGuides(); drawCoverage();
}

function activateFarm() {
  const pending = Boolean(farm().geometryPending);
  const { min, max } = gatewayRange(); elements.gatewayCount.min = String(min); elements.gatewayCount.max = String(max);
  elements.gatewayCount.value = String(recommendedCount()); elements.gatewayRangeText.textContent = pending ? "Calculation pending" : `Choose ${min}–${max}`;
  elements.gatewayCount.disabled = pending; elements.decrease.disabled = pending; elements.increase.disabled = pending;
  elements.showAllDistances.disabled = pending; elements.showCoverage.disabled = pending;
  elements.showAllDistances.checked = false; elements.showCoverage.checked = !pending;
  elements.showWalls.checked = farm().walls.length > 0;
  elements.receptionMetricHelp.textContent = farm().receptionHelp; renderFarmPlan(); updateAll();
}

function scheduleUpdate() {
  if (renderFrame) cancelAnimationFrame(renderFrame);
  renderFrame = requestAnimationFrame(() => { renderFrame = null; updateAll(); });
}

elements.decrease.addEventListener("click", () => { elements.gatewayCount.value = String(clampGatewayCount(Number(elements.gatewayCount.value) - 1)); scheduleUpdate(); });
elements.increase.addEventListener("click", () => { elements.gatewayCount.value = String(clampGatewayCount(Number(elements.gatewayCount.value) + 1)); scheduleUpdate(); });
elements.gatewayCount.addEventListener("input", scheduleUpdate); elements.gatewayCount.addEventListener("change", scheduleUpdate);
elements.farmSelect.addEventListener("change", activateFarm); elements.wallLoss.addEventListener("input", scheduleUpdate);
elements.showAllDistances.addEventListener("change", () => { hoveredGatewayId = null; renderDistanceGuides(); });
elements.showCoverage.addEventListener("change", drawCoverage); elements.showWalls.addEventListener("change", updateOverlayControls);
elements.showRooms.addEventListener("change", updateOverlayControls);
elements.reset.addEventListener("click", () => {
  const pending = Boolean(farm().geometryPending);
  elements.gatewayCount.value = String(recommendedCount()); elements.wallLoss.value = String(DEFAULT_WALL_LOSS);
  elements.showAllDistances.checked = false; elements.showCoverage.checked = !pending;
  elements.showWalls.checked = farm().walls.length > 0; elements.showRooms.checked = true;
  hoveredGatewayId = null; scheduleUpdate();
});

activateFarm();
