"use client";

import { useState } from "react";
import { MaterialIcon } from "./MaterialIcon";

type DetailType = "group" | "building" | "service" | "issue" | "parcel";
type TabId = "info" | "related" | "timeline";

interface DetailField {
  label: string;
  value: string;
}

interface DetailBubbleProps {
  type: DetailType;
  title: string;
  subtitle?: string;
  icon?: string;
  fields: DetailField[];
  note?: string;
  tabs?: Array<{ id: TabId; label: string }>;
  relatedCount?: number;
  position?: { x: number; y: number };
  onClose: () => void;
  onBackToList?: () => void;
}

const typeIcons: Record<DetailType, string> = {
  group: "location_on",
  building: "apartment",
  service: "support_agent",
  issue: "forest",
  parcel: "eco",
};

const typeLabels: Record<DetailType, string> = {
  group: "村组信息",
  building: "建筑信息",
  service: "便民服务",
  issue: "环境问题",
  parcel: "田块信息",
};

export function DetailBubble({
  type,
  title,
  subtitle,
  icon,
  fields,
  note,
  tabs,
  relatedCount,
  position,
  onClose,
  onBackToList,
}: DetailBubbleProps) {
  const [activeTab, setActiveTab] = useState<TabId>("info");

  const displayIcon = icon || typeIcons[type];
  const displaySubtitle = subtitle || typeLabels[type];

  return (
    <div 
      className="detail-bubble"
      style={position ? { left: position.x, top: position.y } : undefined}
    >
      {onBackToList && (
        <button type="button" className="detail-back" onClick={onBackToList}>
          <MaterialIcon name="arrow_forward" /> 返回列表
        </button>
      )}

      <header className="detail-header">
        <div className="detail-heading">
          <span className="detail-icon">
            <MaterialIcon name={displayIcon} />
          </span>
          <div>
            <span className="detail-eyebrow">{displaySubtitle}</span>
            <h2>{title}</h2>
          </div>
        </div>
        <button type="button" className="detail-close" aria-label="关闭" onClick={onClose}>
          <MaterialIcon name="close" />
        </button>
      </header>

      {tabs && tabs.length > 0 && (
        <div className="detail-tabs" role="tablist">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
              {tab.id === "related" && relatedCount !== undefined && (
                <span className="tab-count">{relatedCount}</span>
              )}
            </button>
          ))}
        </div>
      )}

      <div className="detail-pane">
        {activeTab === "info" && (
          <dl className="detail-fields">
            {fields.map((field, idx) => (
              <div key={idx} className="field-row">
                <dt>{field.label}</dt>
                <dd>{field.value}</dd>
              </div>
            ))}
          </dl>
        )}

        {activeTab === "related" && (
          <div className="related-placeholder">
            <p>关联对象 {relatedCount} 个</p>
          </div>
        )}

        {activeTab === "timeline" && (
          <div className="timeline-placeholder">
            <div className="timeline-step">
              <strong>待处理</strong>
              <time>2026-09-20 09:00:00</time>
              <p>问题上报并登记</p>
            </div>
          </div>
        )}
      </div>

      {note && <p className="detail-note">{note}</p>}

      <style jsx>{`
        .detail-bubble {
          position: absolute;
          top: 80px;
          right: 0;
          width: 400px;
          z-index: var(--z-detail);
          display: flex;
          flex-direction: column;
          padding: 24px;
          background: rgba(247, 252, 252, 0.98);
          border: 1px solid var(--border);
          border-radius: 24px;
          box-shadow: 0 16px 40px rgba(18, 60, 74, 0.15), inset 0 1px #fff;
          pointer-events: auto;
        }

        .detail-back {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          height: 40px;
          padding: 6px 10px;
          margin-bottom: 12px;
          font-size: 16px;
          color: var(--accent);
          background: transparent;
          border: 1px solid transparent;
          border-radius: 8px;
          cursor: pointer;
        }

        .detail-back :global(.material-symbols) {
          font-size: 20px;
          transform: rotate(180deg);
        }

        .detail-back:hover:not(:disabled) {
          background: var(--data-hover);
          border-color: var(--border);
        }

        .detail-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 20px;
        }

        .detail-heading {
          display: flex;
          align-items: center;
          gap: 12px;
          min-width: 0;
        }

        .detail-icon {
          display: grid;
          place-items: center;
          width: 44px;
          height: 44px;
          background: var(--data-selected);
          color: var(--accent);
          border-radius: 14px;
          flex: none;
        }

        .detail-heading > div {
          min-width: 0;
        }

        .detail-eyebrow {
          display: block;
          color: var(--muted);
          margin-bottom: 4px;
          font-size: 14px;
          line-height: 20px;
        }

        h2 {
          margin: 0;
          font-size: 26px;
          line-height: 1.25;
          overflow-wrap: anywhere;
        }

        .detail-close {
          width: 40px;
          height: 40px;
          display: grid;
          place-items: center;
          padding: 0;
          color: var(--muted);
          background: transparent;
          border: 1px solid transparent;
          border-radius: 12px;
          flex: none;
          cursor: pointer;
        }

        .detail-close:hover:not(:disabled) {
          color: var(--accent);
          background: var(--data-hover);
          border-color: var(--border);
        }

        .detail-tabs {
          display: flex;
          gap: 8px;
          margin-bottom: 16px;
        }

        .detail-tabs button {
          padding: 8px 12px;
          font-size: 16px;
          font-weight: 400;
          color: var(--text);
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 8px;
          cursor: pointer;
        }

        .detail-tabs button[aria-selected="true"] {
          background: var(--data-selected);
          color: var(--accent);
          border-color: var(--accent);
          font-weight: 600;
        }

        .detail-tabs button:hover:not([aria-selected="true"]) {
          background: var(--data-hover);
        }

        .tab-count {
          margin-left: 4px;
        }

        .detail-pane {
          display: flex;
          flex-direction: column;
          flex: 1;
          min-height: 0;
        }

        .detail-fields {
          display: grid;
          grid-template-columns: 96px minmax(0, 1fr);
          gap: 12px;
          margin: 0;
          padding: 16px;
          background: var(--data-hover);
          border: 1px solid var(--border);
          border-radius: 12px;
          font-size: 18px;
          line-height: 1.35;
        }

        .field-row {
          display: contents;
        }

        dt {
          color: var(--muted);
        }

        dd {
          margin: 0;
          font-weight: 550;
          overflow-wrap: anywhere;
        }

        .detail-note {
          color: var(--muted);
          margin: 12px 0 0;
          font-size: 14px;
          line-height: 1.5;
        }

        .timeline-step {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 8px;
          padding: 12px;
          font-size: 18px;
        }

        .timeline-step time {
          display: block;
          color: var(--muted);
          margin-top: 8px;
          font-size: 16px;
        }

        .timeline-step p {
          margin: 8px 0 0;
          color: var(--muted);
        }

        .related-placeholder {
          padding: 20px;
          text-align: center;
          color: var(--muted);
        }
      `}</style>
    </div>
  );
}
