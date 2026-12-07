"use client";

import { MaterialIcon } from "./MaterialIcon";

type ViewMode = "all" | "fields" | "services" | "issues";

interface BottomNavProps {
  currentMode: ViewMode;
  onModeChange: (mode: ViewMode) => void;
  onResetView: () => void;
  isSceneReady: boolean;
}

const modes: Array<{ id: ViewMode; icon: string; label: string }> = [
  { id: "all", icon: "home", label: "全村" },
  { id: "fields", icon: "grid_view", label: "田块分布" },
  { id: "services", icon: "support_agent", label: "公共服务" },
  { id: "issues", icon: "forest", label: "环境问题" },
];

export function BottomNav({ 
  currentMode, 
  onModeChange, 
  onResetView,
  isSceneReady 
}: BottomNavProps) {
  return (
    <nav className="bottom-nav" aria-label="展示模式">
      {modes.map((mode) => (
        <button
          key={mode.id}
          type="button"
          aria-pressed={currentMode === mode.id}
          onClick={() => onModeChange(mode.id)}
        >
          <MaterialIcon name={mode.icon} /> {mode.label}
        </button>
      ))}
      <button 
        type="button" 
        disabled={!isSceneReady}
        onClick={onResetView}
      >
        <MaterialIcon name="refresh" /> 复位视角
      </button>

      <style jsx>{`
        .bottom-nav {
          position: absolute;
          bottom: 49px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          gap: 8px;
          padding: 5px;
          background: rgba(247, 252, 252, 0.86);
          border: 1px solid var(--border);
          border-radius: 32px;
          white-space: nowrap;
          z-index: var(--z-nav);
        }

        .bottom-nav button {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 13px 28px;
          font: inherit;
          font-size: 18px;
          color: inherit;
          background: var(--surface);
          border: 1px solid transparent;
          border-radius: 25px;
          cursor: pointer;
        }

        .bottom-nav button:hover:not(:disabled) {
          background: #e1f2ef;
          border-color: var(--accent);
        }

        .bottom-nav button:active:not(:disabled) {
          background: #c8e5df;
        }

        .bottom-nav button:disabled {
          color: #677d83;
          cursor: not-allowed;
          background: #e5eded;
        }

        .bottom-nav button[aria-pressed="true"] {
          color: #fff;
          background: var(--accent);
          border-color: var(--accent);
        }

        .bottom-nav button[aria-pressed="true"]:hover:not(:disabled) {
          background: var(--accent);
          color: #fff;
          border-color: var(--accent);
        }

        .bottom-nav button[aria-pressed="true"]:active:not(:disabled) {
          background: var(--text);
          color: #fff;
        }

        .bottom-nav button:last-child {
          margin-left: 8px;
        }
      `}</style>
    </nav>
  );
}
