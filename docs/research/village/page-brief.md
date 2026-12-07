# 青溪村 · 数字乡村治理中心 - Page Brief

## Overview
A digital village governance dashboard for Qingxi Village (青溪村), displaying population, agriculture, public services, and environmental data.

**URL:** https://vtj.pro/village/dist/
**Title:** 青溪村 · 数字乡村治理中心
**Viewport:** 1920x1080 (designed for large displays, with responsive mobile layout)
**Date:** Data as of 2026-09-20 (模拟数据 - Simulated data)

## Color Palette
| Token | Value | Usage |
|-------|-------|-------|
| --surface | #f7fcfc | Background, panel base |
| --bg | #f7fcfc | Page background |
| --text | #123c4a | Primary text |
| --muted | #3b5359 | Secondary text |
| --accent | #087d79 | Primary accent (teal) |
| --chart-accent | #159f9b | Charts, highlights |
| --border | #c8dddd | Panel borders |
| --data-hover | #eef7f5 | Row hover state |
| --data-selected | #e1f2ef | Row selected state |
| --data-active | #c8e5df | Row active state |

### Chart Colors
- Yunxi Group: #159f9b (teal)
- Daoxiang Group: #499fd4 (blue)
- Qingping Group: #62ae72 (green)
- Zhulin Group: #df9677 (orange/coral)
- Rice: #e6b83f (yellow/gold)
- Tea: #62ae72 (green)
- Vegetables: #159f9b (teal)
- Youth (0-17): #499fd4 (blue)
- Adult (18-59): #62ae72 (green)
- Elderly (60+): #e6b83f (yellow/gold)

## Typography
- **Font Family:** "PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif
- **Icons:** Material Symbols Rounded (font-based)
- **Title (h1):** 38px, font-weight: 650, letter-spacing: 1px
- **Panel Headers (h2):** 24px, font-weight: 600
- **Section Headers (h3):** 18px, font-weight: 600
- **Metrics (large numbers):** 34px, font-weight: 600
- **Body text:** 16-18px

## Layout Structure

### Desktop (1920x1080)
```
┌─────────────────────────────────────────────────────────────────┐
│ HEADER: Logo + Title + Report Date                              │
├─────────────────────────────────────────────────────────────────┤
│        ┌─────────────────────────────────┐                      │
│ LEFT   │                                 │  RIGHT PANELS        │
│ PANELS │     3D VILLAGE SCENE            │  ┌─────────────────┐ │
│        │     (canvas/three.js)           │  │ 便民服务        │ │
│ ┌────┐ │     Shows loading/unavailable   │  │ Service Panel   │ │
│ │人口│ │                                 │  └─────────────────┘ │
│ │分布│ │                                 │  ┌─────────────────┐ │
│ │    │ │                                 │  │ 人居环境        │ │
│ └────┘ │                                 │  │ Environment     │ │
│ ┌────┐ │                                 │  └─────────────────┘ │
│ │田园│ │                                 │                      │
│ │产业│ │                                 │                      │
│ └────┘ └─────────────────────────────────┘                      │
│                     KPI METRICS STRIP                            │
├─────────────────────────────────────────────────────────────────┤
│ BOTTOM NAV: 全村 | 田块分布 | 公共服务 | 环境问题 | 复位视角   │
└─────────────────────────────────────────────────────────────────┘
```

### Component Hierarchy
1. **Header** - Brand logo, title, report date badge
2. **Top Metrics Strip** - 4 KPI cards (Population, Households, Crop Area, Service Points)
3. **Dashboard Panels Grid** - 4 data panels in 2x2 layout on sides
4. **Village Stage** - Central 3D scene area with canvas
5. **Scene Controls** - Camera/rotation/zoom controls
6. **Bottom Navigation** - 5 mode toggle buttons

## Key Components

### 1. Header
- Mountain icon (Material Symbols: `landscape`)
- Title: "青溪村 · 数字乡村治理中心"
- Badge: "统计截至 2026-09-20" with "模拟数据" label

### 2. Top Metrics (KPI Strip)
Four metrics in horizontal layout:
| Icon | Label | Value |
|------|-------|-------|
| group | 常住人口 | 2,864 人 |
| home | 常住住户 | 952 户 |
| eco | 在田作物面积 | 1,280 亩 |
| location_on | 公共服务点 | 6 处 |

### 3. Population Panel (人口分布)
- Village groups with bar charts:
  - 云溪组: 824人 (100% bar width, teal)
  - 稻香组: 736人 (89.3%, blue)
  - 清坪组: 692人 (84.0%, green)
  - 竹林组: 612人 (74.3%, orange)
- Age structure segment bar + legend:
  - 0-17岁: 454人, 15.9%
  - 18-59岁: 1,812人, 63.3%
  - 60岁及以上: 598人, 20.9%

### 4. Industry Panel (田园产业)
- Crop area stats:
  - 稻作: 720亩, 56.3%
  - 茶园: 320亩, 25.0%
  - 蔬菜: 240亩, 18.8%
- Link: "查看田块 · 8 块"

### 5. Service Panel (便民服务)
- Primary metric: 本期办结率 91.7%
- Secondary: 本期受理 216件, 本期已办结 198件
- Monthly bar chart (ECharts SVG)
- Chart shows Apr-Sep data with received/completed bars

### 6. Environment Panel (人居环境)
- Summary: 未办结 6件, 本期问题 24件
- Status legend:
  - 待处理: 1
  - 处理中: 2
  - 待复核: 3
  - 已办结: 18
- Recent unresolved issues list

### 7. Scene Area
- Three.js canvas (r186)
- Loading state: spinner + "正在加载三维村庄"
- Controls: view toggles, rotation, zoom, building list
- Current state shows "场景暂不可用" fallback

### 8. Bottom Navigation
5 buttons with icons:
- 全村 (home) - active
- 田块分布 (grid_view)
- 公共服务 (support_agent)
- 环境问题 (forest)
- 复位视角 (refresh) - disabled

## Interactions
1. Panel rows are clickable (aria-pressed states)
2. Scene controls for 3D navigation
3. Bottom nav toggles view modes
4. Card links with hover animations (underline reveal, arrow shift)

## Assets Required
- Material Symbols Rounded font (or inline SVG icons)
- Fonts: System Chinese fonts (PingFang SC, Microsoft YaHei)

## Technical Notes
- Uses three.js r186 for 3D rendering
- ECharts for bar chart in service panel
- Vue.js generated (data-v-app attribute)
- CSS custom properties for theming
- Responsive scaling via CSS transform
