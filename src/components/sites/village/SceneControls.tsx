"use client";

import { useState, useRef, useCallback } from "react";
import { MaterialIcon } from "./MaterialIcon";

interface SceneControlsProps {
  isSceneReady: boolean;
  isAnimating: boolean;
  onToggleAnimation: () => void;
  onViewChange: (view: "overview" | "top" | "oblique") => void;
  onRotate: (direction: "left" | "right") => void;
  onZoom: (direction: "in" | "out") => void;
  onToggleBuildingList: () => void;
  isBuildingListOpen: boolean;
}

const TOOLTIP_DELAY = 700;

export function SceneControls({
  isSceneReady,
  isAnimating,
  onToggleAnimation,
  onViewChange,
  onRotate,
  onZoom,
  onToggleBuildingList,
  isBuildingListOpen,
}: SceneControlsProps) {
  const [tooltip, setTooltip] = useState<string | null>(null);
  const tooltipTimerRef = useRef<ReturnType<typeof setTimeout>>(null);

  const showTooltip = useCallback((text: string) => {
    if (tooltipTimerRef.current) {
      clearTimeout(tooltipTimerRef.current);
    }
    tooltipTimerRef.current = setTimeout(() => {
      setTooltip(text);
    }, TOOLTIP_DELAY);
  }, []);

  const hideTooltip = useCallback(() => {
    if (tooltipTimerRef.current) {
      clearTimeout(tooltipTimerRef.current);
      tooltipTimerRef.current = null;
    }
    setTooltip(null);
  }, []);

  return (
    <div 
      className="scene-controls" 
      role="group" 
      tabIndex={-1} 
      aria-label="场景操作区"
    >
      <div className="control-group" role="group" aria-label="视角切换">
        <button 
          type="button" 
          aria-label="总览"
          disabled={!isSceneReady}
          onClick={() => onViewChange("overview")}
        >
          <MaterialIcon name="explore" />
          <span>总览</span>
        </button>
        <button 
          type="button" 
          aria-label="俯视"
          disabled={!isSceneReady}
          onClick={() => onViewChange("top")}
        >
          <MaterialIcon name="map" />
          <span>俯视</span>
        </button>
        <button 
          type="button" 
          aria-label="斜侧"
          disabled={!isSceneReady}
          onClick={() => onViewChange("oblique")}
        >
          <MaterialIcon name="view_in_ar" />
          <span>斜侧</span>
        </button>
      </div>

      <div className="control-group" role="group" aria-label="场景旋转">
        <button 
          type="button" 
          aria-label="向左旋转"
          disabled={!isSceneReady}
          onClick={() => onRotate("left")}
          onMouseEnter={() => showTooltip("向左旋转")}
          onMouseLeave={hideTooltip}
        >
          <MaterialIcon name="rotate_left" />
        </button>
        <button 
          type="button" 
          aria-label="向右旋转"
          disabled={!isSceneReady}
          onClick={() => onRotate("right")}
          onMouseEnter={() => showTooltip("向右旋转")}
          onMouseLeave={hideTooltip}
        >
          <MaterialIcon name="rotate_right" />
        </button>
      </div>

      <div className="control-group" role="group" aria-label="场景缩放">
        <button 
          type="button" 
          aria-label="放大"
          disabled={!isSceneReady}
          onClick={() => onZoom("in")}
          onMouseEnter={() => showTooltip("放大")}
          onMouseLeave={hideTooltip}
        >
          <MaterialIcon name="zoom_in" />
        </button>
        <button 
          type="button" 
          aria-label="缩小"
          disabled={!isSceneReady}
          onClick={() => onZoom("out")}
          onMouseEnter={() => showTooltip("缩小")}
          onMouseLeave={hideTooltip}
        >
          <MaterialIcon name="zoom_out" />
        </button>
      </div>

      <button
        id="building-list-toggle"
        type="button"
        aria-label="建筑列表"
        aria-expanded={isBuildingListOpen}
        aria-controls="building-list"
        onClick={onToggleBuildingList}
        onMouseEnter={() => showTooltip("建筑列表")}
        onMouseLeave={hideTooltip}
      >
        <MaterialIcon name="apartment" />
      </button>

      <button
        className="motion-toggle"
        type="button"
        aria-label={isAnimating ? "暂停动效" : "播放动效"}
        aria-pressed={!isAnimating}
        aria-disabled={!isSceneReady}
        disabled={!isSceneReady}
        onClick={onToggleAnimation}
        onMouseEnter={() => showTooltip(isAnimating ? "暂停动效" : "播放动效")}
        onMouseLeave={hideTooltip}
      >
        <MaterialIcon name={isAnimating ? "pause" : "play_arrow"} />
      </button>

      {tooltip && (
        <span className="control-tooltip" role="tooltip">
          {tooltip}
        </span>
      )}

      <style jsx>{`
        .scene-controls {
          position: absolute;
          bottom: 125px;
          left: 50%;
          transform: translateX(-50%);
          transform-origin: bottom;
          display: flex;
          align-items: center;
          gap: 12px;
          width: max-content;
          padding: 7px;
          background: rgba(247, 252, 252, 0.8);
          border: 1px solid var(--border);
          border-radius: 16px;
          z-index: var(--z-controls);
          pointer-events: auto;
          box-shadow: 0 4px 16px rgba(18, 60, 74, 0.07);
        }

        .control-group {
          display: flex;
          gap: 4px;
          padding-right: 12px;
          border-right: 1px solid var(--border);
        }

        .scene-controls button {
          display: grid;
          place-items: center;
          width: 30px;
          height: 30px;
          padding: 0;
          color: var(--accent);
          background: transparent;
          border: 1px solid transparent;
          border-radius: 6px;
          cursor: pointer;
          position: relative;
        }

        .control-group:first-child button {
          display: flex;
          justify-content: center;
          gap: 6px;
          width: 80px;
          font-size: 16px;
          background: var(--data-hover);
        }

        .scene-controls button:hover:not(:disabled):not([aria-disabled="true"]) {
          background: var(--data-selected);
          border-color: var(--border);
        }

        .scene-controls button:active:not(:disabled):not([aria-disabled="true"]) {
          background: var(--data-active);
        }

        .scene-controls button[aria-expanded="true"],
        .scene-controls button[aria-expanded="true"]:hover {
          background: var(--accent);
          color: #fff;
        }

        .scene-controls button:disabled {
          color: #677d83;
          opacity: 0.55;
          background: transparent;
          cursor: not-allowed;
        }

        .scene-controls button:focus-visible {
          outline-offset: 0;
        }

        .motion-toggle[aria-pressed="true"],
        .motion-toggle[aria-pressed="true"]:hover:not(:disabled):not([aria-disabled="true"]) {
          background: var(--data-selected);
          color: var(--accent);
          border-color: var(--border);
        }

        .motion-toggle[aria-pressed="true"]:active:not(:disabled):not([aria-disabled="true"]) {
          background: var(--data-active);
          color: var(--accent);
        }

        .motion-toggle[aria-disabled="true"],
        .motion-toggle[aria-disabled="true"]:hover,
        .motion-toggle[aria-disabled="true"]:active {
          color: var(--muted);
          background: transparent;
          border-color: transparent;
          cursor: default;
        }

        .control-tooltip {
          position: absolute;
          bottom: calc(100% + 8px);
          left: 50%;
          transform: translateX(-50%);
          transform-origin: bottom;
          padding: 8px 12px;
          background: var(--text);
          color: var(--surface);
          font-size: 14px;
          line-height: 16px;
          white-space: nowrap;
          border-radius: 8px;
          pointer-events: none;
          box-shadow: 0 4px 16px rgba(18, 60, 74, 0.25);
        }
      `}</style>
    </div>
  );
}
