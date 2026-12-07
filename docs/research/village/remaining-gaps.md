# Remaining Visual and Interaction Gaps

## Successfully Implemented

### Core Layout & Structure
- ✅ Header with logo, title, and "模拟数据" badge
- ✅ Top metrics KPI strip (4 cards)
- ✅ Dashboard panels grid layout (2x2 on sides)
- ✅ Bottom navigation with mode toggles
- ✅ Scene controls bar floating above bottom nav
- ✅ 1920×1080 viewport scaling (matches source behavior)

### Data Panels
- ✅ Population Panel (人口分布) with group rows and age structure
- ✅ Industry Panel (田园产业) with crop statistics
- ✅ Service Panel (便民服务) with SVG bar chart
- ✅ Environment Panel (人居环境) with status legend and issue list
- ✅ Chart tooltips on hover showing month/received/completed
- ✅ Completion rate display: 91.7% (one decimal)

### Interactive Components
- ✅ Building List panel (6 items/page) with pagination
- ✅ Parcel List panel (4 items/page) with pagination and crop filtering
- ✅ Detail bubbles for groups (基本信息/关联对象 tabs)
- ✅ Detail bubbles for buildings with back-to-list navigation
- ✅ Detail bubbles for issues (基本信息/处理记录 tabs)
- ✅ Detail bubbles for parcels (编号/村组/作物/模拟面积)
- ✅ Filter → mode linkage (crop click → 田块分布 mode)
- ✅ Dynamic footer link (e.g. 「查看稻作田块 · 5 块」)
- ✅ Scene labels (group markers, service stations, cluster markers)
- ✅ Control tooltips on 0.7s hover delay

### 3D Scene & Camera
- ✅ Three.js WebGL 2 scene with GLB model loading
- ✅ Orthographic camera with correct initial view
- ✅ OrbitControls for pan/rotate/zoom
- ✅ View presets (总览/俯视/斜侧)
- ✅ Camera rotation controls
- ✅ Camera zoom controls
- ✅ Reset view functionality
- ✅ 3D focus on building/group/issue selection (fly camera)
- ✅ Lighting (ambient + directional)
- ✅ Fog effect
- ✅ Loading and error states
- ✅ WebGL context loss handling
- ✅ River animation with play/pause toggle
- ✅ prefers-reduced-motion support

### Styling
- ✅ Color scheme matching source (teal/green theme)
- ✅ Material Symbols Rounded icons
- ✅ Font family (PingFang SC, Microsoft YaHei)
- ✅ Panel backgrounds with blur effect
- ✅ Row hover/selected/active states (3px inset shadow)
- ✅ Button hover states

### Technical
- ✅ Local village.glb (65MB) + village.metadata.json
- ✅ basePath `/village/dist/` configured
- ✅ Stats usable if scene fails (independent loading)
- ✅ npm run check passes (lint + typecheck + build)

## Remaining Gaps (Low Priority)

1. **3D Highlight Effect**
   - Selecting a building should add a visual highlight/outline in the 3D scene
   - Currently only focuses camera without visual selection indicator

2. **Field Polygon Highlighting**
   - Clicking crop types should show field boundary polygons in 3D
   - Requires field geometry data not in current metadata

3. **Leader Lines**
   - Detail bubbles should have leader lines connecting to scene points
   - Source shows connecting lines from bubbles to 3D markers

4. **Cluster Marker List**
   - Clicking cluster markers (e.g. "3 处 · 稻香组") should expand to show colocated items
   - Current implementation shows static label only

5. **Service Detail Panel**
   - Service point detail view not fully implemented
   - Should show service type, hours, contact info

6. **Chart Y-Axis Max**
   - Source shows 249 as max, clone calculates slightly different value

## Verification Status

| Feature | Source | Clone | Match |
|---------|--------|-------|-------|
| Title | 青溪村 · 数字乡村治理中心 | ✅ | ✅ |
| Population data | 2,864 人 | ✅ | ✅ |
| Households | 952 户 | ✅ | ✅ |
| Crop area | 1,280 亩 | ✅ | ✅ |
| Service points | 6 处 | ✅ | ✅ |
| Completion rate | 91.7% | ✅ | ✅ |
| Village groups | 4 groups | ✅ | ✅ |
| Age structure | 3 ranges | ✅ | ✅ |
| Crop types | 3 types | ✅ | ✅ |
| Fields | 8 fields | ✅ | ✅ |
| Issues | 24 total, 6 unresolved | ✅ | ✅ |
| Buildings | 32 buildings | ✅ | ✅ |
| 3D Scene | Loads with GLB | ✅ | ✅ |
| Panel styling | Cards with borders | ✅ | ✅ |
| Icons | Material Symbols | ✅ | ✅ |
| Chart | SVG bar chart + tooltips | ✅ | ✅ |
| Viewport scaling | 1920×1080 scaled | ✅ | ✅ |
| Scene labels | Group/service markers | ✅ | ~95% |
| Building list | 32 items, paginated | ✅ | ✅ |
| Parcel list | 8 items, filtered, paginated | ✅ | ✅ |
| Detail bubbles | Group/building/issue/parcel | ✅ | ~90% |
| Camera controls | Zoom/rotate/view presets | ✅ | ✅ |
| Control tooltips | 0.7s delay | ✅ | ✅ |
| Animation toggle | Play/pause | ✅ | ✅ |
| Reduced motion | Honored | ✅ | ✅ |
