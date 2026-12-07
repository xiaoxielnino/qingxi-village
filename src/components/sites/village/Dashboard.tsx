"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { Header } from "./Header";
import { TopMetrics } from "./TopMetrics";
import { PopulationPanel } from "./PopulationPanel";
import { IndustryPanel } from "./IndustryPanel";
import { ServicePanel } from "./ServicePanel";
import { EnvironmentPanel } from "./EnvironmentPanel";
import { VillageScene, type VillageSceneHandle } from "./VillageScene";
import { SceneControls } from "./SceneControls";
import { BottomNav } from "./BottomNav";
import { SceneLabels } from "./SceneLabels";
import { BuildingList } from "./BuildingList";
import { ParcelList } from "./ParcelList";
import { DetailBubble } from "./DetailBubble";
import { dashboardData } from "@/data/dashboard";

type ViewMode = "all" | "fields" | "services" | "issues";

export function Dashboard() {
  const [isSceneReady, setIsSceneReady] = useState(false);
  const [isAnimating, setIsAnimating] = useState(true);
  const [viewMode, setViewMode] = useState<ViewMode>("all");
  const [isBuildingListOpen, setIsBuildingListOpen] = useState(false);
  const [dashboardStyle, setDashboardStyle] = useState({ left: 0, top: 0, transform: "scale(1)" });
  const dashboardRef = useRef<HTMLElement>(null);
  const sceneRef = useRef<VillageSceneHandle>(null);
  
  // Filter states
  const [selectedGroup, setSelectedGroup] = useState<string | null>(null);
  const [selectedCrop, setSelectedCrop] = useState<string | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null);
  const [selectedIssue, setSelectedIssue] = useState<string | null>(null);
  
  // Detail states
  const [selectedBuilding, setSelectedBuilding] = useState<string | null>(null);
  const [selectedParcel, setSelectedParcel] = useState<string | null>(null);
  const [showGroupDetail, setShowGroupDetail] = useState(false);
  const [showBuildingDetail, setShowBuildingDetail] = useState(false);
  const [showIssueDetail, setShowIssueDetail] = useState(false);
  const [showParcelDetail, setShowParcelDetail] = useState(false);
  const [isParcelListOpen, setIsParcelListOpen] = useState(false);

  // Name mappings for display
  const groupNames: Record<string, string> = {};
  dashboardData.groups.forEach(g => {
    groupNames[g.id] = g.name;
  });
  
  const cropNames: Record<string, string> = {};
  dashboardData.crops.forEach(c => {
    cropNames[c.id] = c.name;
  });
  
  // Filtered field count based on selected crop
  const filteredFieldCount = selectedCrop 
    ? dashboardData.fields.filter(f => f.cropId === selectedCrop).length 
    : dashboardData.fields.length;

  // Handle viewport scaling like source
  useEffect(() => {
    const updateScale = () => {
      const designWidth = 1920;
      const designHeight = 1080;
      const windowWidth = window.innerWidth;
      const windowHeight = window.innerHeight;
      
      const scaleX = windowWidth / designWidth;
      const scaleY = windowHeight / designHeight;
      const scale = Math.min(scaleX, scaleY);
      
      const left = (windowWidth - designWidth * scale) / 2;
      const top = (windowHeight - designHeight * scale) / 2;
      
      setDashboardStyle({
        left: Math.max(0, left),
        top: Math.max(0, top),
        transform: `scale(${scale})`,
      });
    };

    updateScale();
    window.addEventListener("resize", updateScale);
    return () => window.removeEventListener("resize", updateScale);
  }, []);

  const handleSceneReady = useCallback(() => {
    setIsSceneReady(true);
  }, []);

  const handleSceneError = useCallback((error: string) => {
    console.error("Scene error:", error);
  }, []);

  const handleViewChange = useCallback((view: "overview" | "top" | "oblique") => {
    sceneRef.current?.setView(view);
  }, []);

  const handleRotate = useCallback((direction: "left" | "right") => {
    sceneRef.current?.rotate(direction);
  }, []);

  const handleZoom = useCallback((direction: "in" | "out") => {
    sceneRef.current?.zoom(direction);
  }, []);

  const handleResetView = useCallback(() => {
    sceneRef.current?.resetView();
  }, []);

  // Handle group selection from population panel
  const handleGroupSelect = useCallback((groupId: string | null) => {
    setSelectedGroup(groupId);
    setShowGroupDetail(groupId !== null);
    
    // Focus on first building in group if selected
    if (groupId) {
      const building = dashboardData.buildings.find(b => b.groupId === groupId);
      if (building) {
        sceneRef.current?.focusOnPosition(building.position);
      }
    }
  }, []);

  // Handle building selection from list
  const handleBuildingSelect = useCallback((buildingId: string) => {
    setSelectedBuilding(buildingId);
    setShowBuildingDetail(true);
    
    // Focus camera on building position
    const building = dashboardData.buildings.find(b => b.id === buildingId);
    if (building) {
      sceneRef.current?.focusOnPosition(building.position);
    }
  }, []);

  // Handle issue selection
  const handleIssueSelect = useCallback((issueId: string | null) => {
    setSelectedIssue(issueId);
    setShowIssueDetail(issueId !== null);
    
    // Focus on issue location (use first building in group as proxy)
    if (issueId) {
      const issue = dashboardData.environmentIssues.find(i => i.id === issueId);
      if (issue) {
        const building = dashboardData.buildings.find(b => b.groupId === issue.groupId);
        if (building) {
          sceneRef.current?.focusOnPosition(building.position);
        }
      }
    }
  }, []);

  // Handle crop selection → switch to field mode
  const handleCropSelect = useCallback((cropId: string | null) => {
    setSelectedCrop(cropId);
    if (cropId !== null) {
      setViewMode("fields");
    }
  }, []);

  // Handle parcel selection
  const handleParcelSelect = useCallback((parcelId: string) => {
    setSelectedParcel(parcelId);
    setShowParcelDetail(true);
    
    // Focus camera (use group's first building as proxy for parcel location)
    const parcel = dashboardData.fields.find(f => f.id === parcelId);
    if (parcel) {
      const building = dashboardData.buildings.find(b => b.groupId === parcel.groupId);
      if (building) {
        sceneRef.current?.focusOnPosition(building.position);
      }
    }
  }, []);

  // Open parcel list
  const handleViewParcels = useCallback(() => {
    setIsParcelListOpen(true);
    setViewMode("fields");
  }, []);

  // Get selected entities
  const selectedGroupData = dashboardData.groups.find(g => g.id === selectedGroup);
  const selectedBuildingData = dashboardData.buildings.find(b => b.id === selectedBuilding);
  const selectedIssueData = dashboardData.environmentIssues.find(i => i.id === selectedIssue);
  const selectedParcelData = dashboardData.fields.find(f => f.id === selectedParcel);

  return (
    <div className="dashboard-viewport">
      <main 
        ref={dashboardRef}
        className="dashboard"
        style={{
          left: dashboardStyle.left,
          top: dashboardStyle.top,
          transform: dashboardStyle.transform,
        }}
      >
        <Header 
          reportDate={dashboardData.reportDate} 
          isSimulated={dashboardData.isSimulated} 
        />

        <TopMetrics 
          population={dashboardData.summary.population}
          households={dashboardData.summary.households}
          cropArea={dashboardData.summary.cropArea}
          servicePoints={dashboardData.summary.servicePoints}
        />

        <div className="data-feedback" role="status" aria-live="polite" />

        <VillageScene 
          ref={sceneRef}
          onSceneReady={handleSceneReady}
          onSceneError={handleSceneError}
          isAnimating={isAnimating}
        />

        <SceneLabels
          groups={dashboardData.groups}
          servicePoints={dashboardData.servicePoints}
          isSceneReady={isSceneReady}
          viewMode={viewMode}
        />

        <BuildingList
          buildings={dashboardData.buildings}
          isOpen={isBuildingListOpen}
          onClose={() => setIsBuildingListOpen(false)}
          onBuildingSelect={handleBuildingSelect}
          selectedBuilding={selectedBuilding}
          groupNames={groupNames}
        />

        <ParcelList
          parcels={dashboardData.fields}
          selectedCrop={selectedCrop}
          isOpen={isParcelListOpen}
          onClose={() => setIsParcelListOpen(false)}
          onParcelSelect={handleParcelSelect}
          selectedParcel={selectedParcel}
          groupNames={groupNames}
          cropNames={cropNames}
        />

        {showGroupDetail && selectedGroupData && (
          <DetailBubble
            type="group"
            title={selectedGroupData.name}
            fields={[
              { label: "编号", value: selectedGroupData.id },
              { label: "人口", value: `${selectedGroupData.population}人` },
              { label: "户数", value: `${selectedGroupData.households}户` },
            ]}
            tabs={[
              { id: "info", label: "基本信息" },
              { id: "related", label: "关联对象" },
            ]}
            relatedCount={selectedGroupData.buildings}
            onClose={() => {
              setSelectedGroup(null);
              setShowGroupDetail(false);
            }}
          />
        )}

        {showBuildingDetail && selectedBuildingData && (
          <DetailBubble
            type="building"
            title={selectedBuildingData.name}
            fields={[
              { label: "编号", value: selectedBuildingData.id },
              { label: "所属村组", value: groupNames[selectedBuildingData.groupId] },
              { label: "类型", value: selectedBuildingData.type },
            ]}
            note="建筑为模拟数据，不代表实际建筑结构。"
            onClose={() => {
              setSelectedBuilding(null);
              setShowBuildingDetail(false);
            }}
            onBackToList={() => {
              setSelectedBuilding(null);
              setShowBuildingDetail(false);
            }}
          />
        )}

        {showIssueDetail && selectedIssueData && (
          <DetailBubble
            type="issue"
            title={selectedIssueData.title}
            icon="forest"
            fields={[
              { label: "编号", value: selectedIssueData.id },
              { label: "所属村组", value: groupNames[selectedIssueData.groupId] || "云溪组" },
              { label: "地点", value: selectedIssueData.location || "云溪组沿河段" },
              { label: "类别", value: selectedIssueData.category || "河岸保洁" },
              { label: "上报时间", value: selectedIssueData.date },
              { label: "当前状态", value: selectedIssueData.status },
            ]}
            tabs={[
              { id: "info", label: "基本信息" },
              { id: "timeline", label: "处理记录" },
            ]}
            note="沿河段有零散杂物，需集中清理。"
            onClose={() => {
              setSelectedIssue(null);
              setShowIssueDetail(false);
            }}
            onBackToList={() => {
              setSelectedIssue(null);
              setShowIssueDetail(false);
            }}
          />
        )}

        {showParcelDetail && selectedParcelData && (
          <DetailBubble
            type="parcel"
            title={selectedParcelData.name}
            icon="eco"
            fields={[
              { label: "编号", value: selectedParcelData.id },
              { label: "所属村组", value: groupNames[selectedParcelData.groupId] },
              { label: "作物", value: cropNames[selectedParcelData.cropId] },
              { label: "模拟面积", value: `${selectedParcelData.area} 亩` },
            ]}
            note="示意田块，面积为模拟业务数据。"
            onClose={() => {
              setSelectedParcel(null);
              setShowParcelDetail(false);
            }}
            onBackToList={() => {
              setSelectedParcel(null);
              setShowParcelDetail(false);
            }}
          />
        )}

        <SceneControls
          isSceneReady={isSceneReady}
          isAnimating={isAnimating}
          onToggleAnimation={() => setIsAnimating(!isAnimating)}
          onViewChange={handleViewChange}
          onRotate={handleRotate}
          onZoom={handleZoom}
          onToggleBuildingList={() => setIsBuildingListOpen(!isBuildingListOpen)}
          isBuildingListOpen={isBuildingListOpen}
        />

        <div className="dashboard-panels">
          <PopulationPanel
            groups={dashboardData.groups}
            ageStructure={dashboardData.ageStructure}
            selectedGroup={selectedGroup}
            onGroupSelect={handleGroupSelect}
          />

          <IndustryPanel
            crops={dashboardData.crops}
            fieldCount={dashboardData.fields.length}
            selectedCrop={selectedCrop}
            onCropSelect={handleCropSelect}
            onViewParcels={handleViewParcels}
            filteredFieldCount={filteredFieldCount}
          />

          <ServicePanel
            stats={dashboardData.serviceStats}
            servicePointCount={dashboardData.summary.servicePoints}
          />

          <EnvironmentPanel
            total={dashboardData.environmentSummary.total}
            unresolved={dashboardData.environmentSummary.unresolved}
            byStatus={dashboardData.environmentSummary.byStatus}
            recentIssues={dashboardData.environmentIssues}
            selectedStatus={selectedStatus}
            onStatusSelect={setSelectedStatus}
            selectedIssue={selectedIssue}
            onIssueSelect={handleIssueSelect}
          />
        </div>

        <BottomNav
          currentMode={viewMode}
          onModeChange={setViewMode}
          onResetView={handleResetView}
          isSceneReady={isSceneReady}
        />
      </main>

      <style jsx>{`
        .dashboard-viewport {
          position: fixed;
          inset: 0;
          overflow: hidden;
        }

        .dashboard {
          position: absolute;
          width: 1920px;
          height: 1080px;
          padding: 30px 28px;
          transform-origin: 0 0;
          isolation: isolate;
          overflow: clip;
        }

        .dashboard::before {
          content: "";
          position: absolute;
          inset: -1px;
          background: 
            linear-gradient(
              to right,
              var(--surface),
              rgba(247, 252, 252, 0.5) 80px,
              transparent 320px,
              transparent calc(100% - 320px),
              rgba(247, 252, 252, 0.5) calc(100% - 80px),
              var(--surface)
            ),
            linear-gradient(
              to bottom,
              var(--surface),
              rgba(247, 252, 252, 0.86) 80px,
              transparent 230px,
              transparent 900px,
              var(--surface)
            );
          z-index: var(--z-atmosphere);
          pointer-events: none;
        }

        .data-feedback {
          position: absolute;
          top: 84px;
          left: 28px;
          right: 28px;
          display: flex;
          align-items: center;
          gap: 16px;
          min-height: 30px;
          font-size: 16px;
          z-index: var(--z-feedback);
          color: var(--text);
          pointer-events: none;
        }

        .dashboard-panels {
          position: absolute;
          inset: 118px 28px 110px;
          display: grid;
          grid-template-rows: 1fr 1fr;
          grid-template-columns: 400px 1fr 400px;
          gap: 24px;
          z-index: var(--z-panels);
          pointer-events: none;
        }
      `}</style>
    </div>
  );
}
