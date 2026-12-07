"use client";

import { useMemo } from "react";
import type { VillageGroup, ServicePoint } from "@/data/dashboard";

interface SceneLabelProps {
  groups: VillageGroup[];
  servicePoints: ServicePoint[];
  isSceneReady: boolean;
  viewMode: string;
}

interface LabelPosition {
  id: string;
  label: string;
  type: "group" | "service" | "cluster";
  x: number;
  y: number;
  count?: number;
  groupName?: string;
}

const groupPositions: Record<string, { x: number; y: number }> = {
  yunxi: { x: 72, y: 55 },
  daoxiang: { x: 48, y: 42 },
  qingping: { x: 48, y: 55 },
  zhulin: { x: 60, y: 25 },
};

export function SceneLabels({ groups, servicePoints, isSceneReady, viewMode }: SceneLabelProps) {
  const labels = useMemo<LabelPosition[]>(() => {
    if (!isSceneReady) return [];
    
    const result: LabelPosition[] = [];
    
    if (viewMode === "all" || viewMode === "fields") {
      groups.forEach((group) => {
        const pos = groupPositions[group.id];
        if (pos) {
          result.push({
            id: `group-${group.id}`,
            label: group.name,
            type: "group",
            x: pos.x,
            y: pos.y,
          });
        }
      });
    }

    if (viewMode === "all" && servicePoints.length > 0) {
      result.push(
        { id: "service-nursing", label: servicePoints[0].name, type: "service", x: 46, y: 38 },
        { id: "cluster-daoxiang", label: "3 处 · 稻香组", type: "cluster", x: 50, y: 48, count: 3, groupName: "稻香组" }
      );
    }

    return result;
  }, [isSceneReady, viewMode, groups, servicePoints]);

  if (!isSceneReady || labels.length === 0) return null;

  return (
    <div className="scene-labels-container">
      {labels.map((label) => (
        <span
          key={label.id}
          className={`scene-label scene-label-${label.type}`}
          style={{
            left: `${label.x}%`,
            top: `${label.y}%`,
          }}
        >
          {label.label}
        </span>
      ))}

      <style jsx>{`
        .scene-labels-container {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
          z-index: 2;
        }

        .scene-label {
          position: absolute;
          transform: translate(-50%, -50%);
          padding: 7px 12px;
          font-size: 16px;
          white-space: nowrap;
          border-radius: 5px;
          pointer-events: auto;
          cursor: pointer;
        }

        .scene-label-group {
          background: var(--accent);
          color: #fff;
          border: 1px solid #fff;
        }

        .scene-label-service {
          background: var(--surface);
          color: var(--text);
          border: 1px solid var(--border);
          box-shadow: 0 2px 6px rgba(18, 60, 74, 0.13);
        }

        .scene-label-cluster {
          background: var(--surface);
          color: var(--text);
          border: 1px solid var(--border);
          box-shadow: 0 2px 6px rgba(18, 60, 74, 0.13);
        }

        .scene-label:hover {
          background: var(--data-hover);
          border-color: var(--accent);
        }

        .scene-label-group:hover {
          background: var(--text);
        }
      `}</style>
    </div>
  );
}
