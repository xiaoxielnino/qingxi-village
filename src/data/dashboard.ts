export interface VillageGroup {
  id: string;
  name: string;
  population: number;
  households: number;
  buildings: number;
  color: string;
}

export interface AgeGroup {
  range: string;
  count: number;
  percentage: number;
  color: string;
}

export interface Crop {
  id: string;
  name: string;
  area: number;
  percentage: number;
  color: string;
}

export interface Field {
  id: string;
  name: string;
  cropId: string;
  area: number;
  groupId: string;
}

export interface ServicePoint {
  id: string;
  name: string;
  type: string;
  groupId: string;
  position: [number, number, number];
  colocatedWith?: string;
}

export interface ServiceStats {
  received: number;
  completed: number;
  completionRate: number;
  monthlyStats: Array<{
    month: string;
    label: string;
    received: number;
    completed: number;
  }>;
}

export interface EnvironmentIssue {
  id: string;
  title: string;
  location: string;
  groupId: string;
  category: string;
  status: "pending" | "processing" | "review" | "completed";
  statusLabel: string;
  date: string;
  createdAt: string;
}

export interface Building {
  id: string;
  name: string;
  groupId: string;
  type: string;
  category: "public-service" | "residential";
  position: [number, number, number];
  anchorNode: string;
  households: number;
}

export interface DashboardData {
  reportDate: string;
  isSimulated: boolean;
  summary: {
    population: number;
    households: number;
    cropArea: number;
    servicePoints: number;
  };
  groups: VillageGroup[];
  ageStructure: AgeGroup[];
  crops: Crop[];
  fields: Field[];
  servicePoints: ServicePoint[];
  serviceStats: ServiceStats;
  environmentIssues: EnvironmentIssue[];
  environmentSummary: {
    total: number;
    unresolved: number;
    byStatus: Record<string, number>;
  };
  buildings: Building[];
}

export const dashboardData: DashboardData = {
  reportDate: "2026-09-20",
  isSimulated: true,
  summary: {
    population: 2864,
    households: 952,
    cropArea: 1280,
    servicePoints: 6,
  },
  groups: [
    { id: "yunxi", name: "云溪组", population: 824, households: 274, buildings: 1, color: "#159f9b" },
    { id: "daoxiang", name: "稻香组", population: 736, households: 245, buildings: 11, color: "#499fd4" },
    { id: "qingping", name: "清坪组", population: 692, households: 231, buildings: 10, color: "#62ae72" },
    { id: "zhulin", name: "竹林组", population: 612, households: 202, buildings: 10, color: "#df9677" },
  ],
  ageStructure: [
    { range: "0–17 岁", count: 454, percentage: 15.9, color: "#499fd4" },
    { range: "18–59 岁", count: 1812, percentage: 63.3, color: "#62ae72" },
    { range: "60 岁及以上", count: 598, percentage: 20.9, color: "#e6b83f" },
  ],
  crops: [
    { id: "rice", name: "稻作", area: 720, percentage: 56.3, color: "#e6b83f" },
    { id: "tea", name: "茶园", area: 320, percentage: 25.0, color: "#62ae72" },
    { id: "vegetables", name: "蔬菜", area: 240, percentage: 18.8, color: "#159f9b" },
  ],
  fields: [
    { id: "field-001", name: "东田一号", cropId: "rice", area: 120, groupId: "yunxi" },
    { id: "field-002", name: "东田二号", cropId: "rice", area: 180, groupId: "yunxi" },
    { id: "field-003", name: "西坡稻田", cropId: "rice", area: 220, groupId: "daoxiang" },
    { id: "field-004", name: "河谷稻田", cropId: "rice", area: 200, groupId: "qingping" },
    { id: "field-005", name: "云雾茶山", cropId: "tea", area: 180, groupId: "yunxi" },
    { id: "field-006", name: "竹林茶园", cropId: "tea", area: 140, groupId: "zhulin" },
    { id: "field-007", name: "村前菜地", cropId: "vegetables", area: 120, groupId: "daoxiang" },
    { id: "field-008", name: "河畔菜园", cropId: "vegetables", area: 120, groupId: "qingping" },
  ],
  servicePoints: [
    { id: "sp-001", name: "村民服务中心", type: "综合服务", groupId: "daoxiang", position: [-35.58, 1.44, 26.0] },
    { id: "sp-002", name: "便民邮政站", type: "邮政", groupId: "daoxiang", position: [-35.58, 1.44, 26.0], colocatedWith: "sp-001" },
    { id: "sp-003", name: "云溪卫生站", type: "医疗", groupId: "yunxi", position: [21.80, 1.16, 55.0] },
    { id: "sp-004", name: "清坪便民点", type: "便民", groupId: "qingping", position: [32.88, 1.11, -5.0] },
    { id: "sp-005", name: "竹林文化站", type: "文化", groupId: "zhulin", position: [32.34, 1.51, -58.0] },
    { id: "sp-006", name: "农技服务站", type: "农业", groupId: "daoxiang", position: [-48.80, 1.27, 43.0] },
  ],
  serviceStats: {
    received: 216,
    completed: 198,
    completionRate: 91.7,
    monthlyStats: [
      { month: "2026-04", label: "4月", received: 168, completed: 168 },
      { month: "2026-05", label: "5月", received: 174, completed: 174 },
      { month: "2026-06", label: "6月", received: 183, completed: 183 },
      { month: "2026-07", label: "7月", received: 191, completed: 191 },
      { month: "2026-08", label: "8月", received: 208, completed: 206 },
      { month: "2026-09", label: "9月", received: 216, completed: 198 },
    ],
  },
  environmentIssues: [
    { id: "issue-01", title: "河岸杂物清理", location: "云溪组沿河段", groupId: "yunxi", category: "河岸保洁", status: "pending", statusLabel: "待处理", date: "2026-09-20 09:00:00", createdAt: "2026-09-20" },
    { id: "issue-02", title: "公共设施维护", location: "云溪组公共步道", groupId: "yunxi", category: "设施维护", status: "processing", statusLabel: "处理中", date: "2026-09-18 10:30:00", createdAt: "2026-09-18" },
    { id: "issue-03", title: "道路积尘清扫", location: "清坪组沿河段", groupId: "qingping", category: "环境卫生", status: "processing", statusLabel: "处理中", date: "2026-09-17 14:00:00", createdAt: "2026-09-17" },
    { id: "issue-04", title: "路灯维修", location: "稻香组路口", groupId: "daoxiang", category: "设施维修", status: "review", statusLabel: "待复核", date: "2026-09-15 08:00:00", createdAt: "2026-09-15" },
    { id: "issue-05", title: "绿化养护", location: "竹林组广场", groupId: "zhulin", category: "绿化管理", status: "review", statusLabel: "待复核", date: "2026-09-14 11:00:00", createdAt: "2026-09-14" },
    { id: "issue-06", title: "护栏维修", location: "清坪组桥头", groupId: "qingping", category: "设施维修", status: "review", statusLabel: "待复核", date: "2026-09-12 09:30:00", createdAt: "2026-09-12" },
    { id: "issue-07", title: "垃圾清运", location: "云溪组村口", groupId: "yunxi", category: "环境卫生", status: "completed", statusLabel: "已办结", date: "2026-09-10 08:00:00", createdAt: "2026-09-10" },
    { id: "issue-08", title: "水体保洁", location: "稻香组河道", groupId: "daoxiang", category: "河岸保洁", status: "completed", statusLabel: "已办结", date: "2026-09-09 10:00:00", createdAt: "2026-09-09" },
    { id: "issue-09", title: "杂草清理", location: "竹林组步道", groupId: "zhulin", category: "绿化管理", status: "completed", statusLabel: "已办结", date: "2026-09-08 14:00:00", createdAt: "2026-09-08" },
    { id: "issue-10", title: "设施清洗", location: "清坪组广场", groupId: "qingping", category: "环境卫生", status: "completed", statusLabel: "已办结", date: "2026-09-07 09:00:00", createdAt: "2026-09-07" },
    { id: "issue-11", title: "排水疏通", location: "云溪组田埂", groupId: "yunxi", category: "设施维修", status: "completed", statusLabel: "已办结", date: "2026-09-06 11:00:00", createdAt: "2026-09-06" },
    { id: "issue-12", title: "坑洼修补", location: "稻香组路面", groupId: "daoxiang", category: "道路养护", status: "completed", statusLabel: "已办结", date: "2026-09-05 08:30:00", createdAt: "2026-09-05" },
    { id: "issue-13", title: "渠道清淤", location: "竹林组水渠", groupId: "zhulin", category: "河岸保洁", status: "completed", statusLabel: "已办结", date: "2026-09-04 10:00:00", createdAt: "2026-09-04" },
    { id: "issue-14", title: "标线重涂", location: "清坪组村道", groupId: "qingping", category: "道路养护", status: "completed", statusLabel: "已办结", date: "2026-09-03 14:00:00", createdAt: "2026-09-03" },
    { id: "issue-15", title: "灯泡更换", location: "云溪组路灯", groupId: "yunxi", category: "设施维修", status: "completed", statusLabel: "已办结", date: "2026-09-02 09:00:00", createdAt: "2026-09-02" },
    { id: "issue-16", title: "桥面清洗", location: "稻香组桥面", groupId: "daoxiang", category: "环境卫生", status: "completed", statusLabel: "已办结", date: "2026-09-01 11:00:00", createdAt: "2026-09-01" },
    { id: "issue-17", title: "围栏修复", location: "竹林组围栏", groupId: "zhulin", category: "设施维修", status: "completed", statusLabel: "已办结", date: "2026-08-30 08:00:00", createdAt: "2026-08-30" },
    { id: "issue-18", title: "花木补植", location: "清坪组花坛", groupId: "qingping", category: "绿化管理", status: "completed", statusLabel: "已办结", date: "2026-08-28 10:30:00", createdAt: "2026-08-28" },
    { id: "issue-19", title: "地面清扫", location: "云溪组停车场", groupId: "yunxi", category: "环境卫生", status: "completed", statusLabel: "已办结", date: "2026-08-26 14:00:00", createdAt: "2026-08-26" },
    { id: "issue-20", title: "器材检修", location: "稻香组健身区", groupId: "daoxiang", category: "设施维修", status: "completed", statusLabel: "已办结", date: "2026-08-24 09:00:00", createdAt: "2026-08-24" },
    { id: "issue-21", title: "座椅修复", location: "竹林组凉亭", groupId: "zhulin", category: "设施维修", status: "completed", statusLabel: "已办结", date: "2026-08-22 11:00:00", createdAt: "2026-08-22" },
    { id: "issue-22", title: "玻璃更换", location: "清坪组告示栏", groupId: "qingping", category: "设施维修", status: "completed", statusLabel: "已办结", date: "2026-08-20 08:30:00", createdAt: "2026-08-20" },
    { id: "issue-23", title: "消毒除臭", location: "云溪组垃圾站", groupId: "yunxi", category: "环境卫生", status: "completed", statusLabel: "已办结", date: "2026-08-18 10:00:00", createdAt: "2026-08-18" },
    { id: "issue-24", title: "设施维护", location: "稻香组公厕", groupId: "daoxiang", category: "设施维修", status: "completed", statusLabel: "已办结", date: "2026-08-16 14:00:00", createdAt: "2026-08-16" },
  ],
  environmentSummary: {
    total: 24,
    unresolved: 6,
    byStatus: {
      pending: 1,
      processing: 2,
      review: 3,
      completed: 18,
    },
  },
  buildings: [
    { id: "building-001", name: "村民服务中心", groupId: "daoxiang", type: "公共服务", category: "public-service", position: [-35.59, 1.44, 26.0], anchorNode: "building-001-anchor", households: 0 },
    { id: "building-002", name: "民居 02", groupId: "daoxiang", type: "住宅", category: "residential", position: [-33.87, 0.93, 48.0], anchorNode: "building-002-anchor", households: 3 },
    { id: "building-003", name: "民居 03", groupId: "daoxiang", type: "住宅", category: "residential", position: [-48.80, 1.27, 43.0], anchorNode: "building-003-anchor", households: 1 },
    { id: "building-004", name: "民居 04", groupId: "daoxiang", type: "住宅", category: "residential", position: [-54.40, 1.70, 24.0], anchorNode: "building-004-anchor", households: 2 },
    { id: "building-005", name: "民居 05", groupId: "daoxiang", type: "住宅", category: "residential", position: [-38.54, 1.19, 37.0], anchorNode: "building-005-anchor", households: 3 },
    { id: "building-006", name: "民居 06", groupId: "qingping", type: "住宅", category: "residential", position: [-24.90, 1.17, -23.0], anchorNode: "building-006-anchor", households: 1 },
    { id: "building-007", name: "民居 07", groupId: "qingping", type: "住宅", category: "residential", position: [-35.38, 1.38, -31.0], anchorNode: "building-007-anchor", households: 2 },
    { id: "building-008", name: "民居 08", groupId: "qingping", type: "住宅", category: "residential", position: [-18.93, 1.20, -35.0], anchorNode: "building-008-anchor", households: 3 },
    { id: "building-009", name: "民居 09", groupId: "qingping", type: "住宅", category: "residential", position: [-50.15, 1.68, -22.0], anchorNode: "building-009-anchor", households: 1 },
    { id: "building-010", name: "民居 10", groupId: "zhulin", type: "住宅", category: "residential", position: [-22.93, 1.20, -71.0], anchorNode: "building-010-anchor", households: 2 },
    { id: "building-011", name: "民居 11", groupId: "zhulin", type: "住宅", category: "residential", position: [-36.90, 1.19, -79.0], anchorNode: "building-011-anchor", households: 3 },
    { id: "building-012", name: "民居 12", groupId: "zhulin", type: "住宅", category: "residential", position: [-49.61, 1.49, -87.0], anchorNode: "building-012-anchor", households: 1 },
    { id: "building-013", name: "民居 13", groupId: "zhulin", type: "住宅", category: "residential", position: [-24.46, 1.11, -85.0], anchorNode: "building-013-anchor", households: 2 },
    { id: "building-014", name: "民居 14", groupId: "daoxiang", type: "住宅", category: "residential", position: [-66.07, 2.30, 47.0], anchorNode: "building-014-anchor", households: 3 },
    { id: "building-015", name: "民居 15", groupId: "daoxiang", type: "住宅", category: "residential", position: [-63.68, 1.92, 35.0], anchorNode: "building-015-anchor", households: 1 },
    { id: "building-016", name: "民居 16", groupId: "yunxi", type: "住宅", category: "residential", position: [21.80, 1.16, 55.0], anchorNode: "building-016-anchor", households: 2 },
    { id: "building-017", name: "民居 17", groupId: "daoxiang", type: "住宅", category: "residential", position: [34.76, 1.15, 49.0], anchorNode: "building-017-anchor", households: 3 },
    { id: "building-018", name: "民居 18", groupId: "daoxiang", type: "住宅", category: "residential", position: [46.43, 1.61, 42.0], anchorNode: "building-018-anchor", households: 1 },
    { id: "building-019", name: "民居 19", groupId: "daoxiang", type: "住宅", category: "residential", position: [19.35, 1.21, 34.0], anchorNode: "building-019-anchor", households: 2 },
    { id: "building-020", name: "民居 20", groupId: "qingping", type: "住宅", category: "residential", position: [32.88, 1.11, -5.0], anchorNode: "building-020-anchor", households: 3 },
    { id: "building-021", name: "民居 21", groupId: "qingping", type: "住宅", category: "residential", position: [49.29, 1.21, -13.0], anchorNode: "building-021-anchor", households: 1 },
    { id: "building-022", name: "民居 22", groupId: "qingping", type: "住宅", category: "residential", position: [59.88, 1.90, -5.0], anchorNode: "building-022-anchor", households: 2 },
    { id: "building-023", name: "民居 23", groupId: "qingping", type: "住宅", category: "residential", position: [35.45, 0.88, -17.0], anchorNode: "building-023-anchor", households: 3 },
    { id: "building-024", name: "民居 24", groupId: "zhulin", type: "住宅", category: "residential", position: [32.34, 1.51, -58.0], anchorNode: "building-024-anchor", households: 1 },
    { id: "building-025", name: "民居 25", groupId: "zhulin", type: "住宅", category: "residential", position: [44.08, 1.60, -66.0], anchorNode: "building-025-anchor", households: 2 },
    { id: "building-026", name: "民居 26", groupId: "zhulin", type: "住宅", category: "residential", position: [57.93, 2.05, -60.0], anchorNode: "building-026-anchor", households: 3 },
    { id: "building-027", name: "民居 27", groupId: "zhulin", type: "住宅", category: "residential", position: [27.85, 1.15, -73.0], anchorNode: "building-027-anchor", households: 1 },
    { id: "building-028", name: "民居 28", groupId: "zhulin", type: "住宅", category: "residential", position: [55.96, 1.84, -76.0], anchorNode: "building-028-anchor", households: 2 },
    { id: "building-029", name: "民居 29", groupId: "qingping", type: "住宅", category: "residential", position: [-62.52, 3.14, -30.0], anchorNode: "building-029-anchor", households: 3 },
    { id: "building-030", name: "民居 30", groupId: "qingping", type: "住宅", category: "residential", position: [75.93, 3.29, -12.0], anchorNode: "building-030-anchor", households: 1 },
    { id: "building-031", name: "民居 31", groupId: "zhulin", type: "住宅", category: "residential", position: [-63.80, 2.95, -78.0], anchorNode: "building-031-anchor", households: 2 },
    { id: "building-032", name: "民居 32", groupId: "zhulin", type: "住宅", category: "residential", position: [69.00, 2.97, -67.0], anchorNode: "building-032-anchor", households: 3 },
  ],
};

export const apiResponse = {
  code: 0,
  message: "success",
  data: dashboardData,
};
