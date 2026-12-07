"use client";

import { MaterialIcon } from "./MaterialIcon";
import type { Crop } from "@/data/dashboard";

interface IndustryPanelProps {
  crops: Crop[];
  fieldCount: number;
  selectedCrop: string | null;
  onCropSelect: (cropId: string | null) => void;
  onViewParcels: () => void;
  filteredFieldCount: number;
}

export function IndustryPanel({ 
  crops, 
  fieldCount, 
  selectedCrop, 
  onCropSelect,
  onViewParcels,
  filteredFieldCount,
}: IndustryPanelProps) {
  const maxArea = Math.max(...crops.map(c => c.area));
  const selectedCropName = crops.find(c => c.id === selectedCrop)?.name;

  return (
    <section className="panel industry-panel" aria-labelledby="industry-title">
      <header>
        <h2 id="industry-title">
          <MaterialIcon name="eco" /> 田园产业
        </h2>
        <small>全村统计</small>
      </header>

      <p className="section-caption">作物面积与占比</p>

      <div className="stat-rows crop-rows" aria-label="作物类别入口">
        {crops.map((crop) => (
          <button
            key={crop.id}
            type="button"
            className="card-data-row"
            aria-label={`筛选${crop.name}`}
            aria-pressed={selectedCrop === crop.id}
            data-crop={crop.id}
            onClick={() => onCropSelect(selectedCrop === crop.id ? null : crop.id)}
          >
            <span>{crop.name}</span>
            <strong>
              {crop.area} <small>亩</small>
              <small className="row-percentage">{crop.percentage}%</small>
            </strong>
            <span className="row-track" aria-hidden="true">
              <i style={{ 
                width: `${(crop.area / maxArea) * 100}%`, 
                background: crop.color 
              }} />
            </span>
          </button>
        ))}
      </div>

      <div className="card-footer">
        <p className="note">示意面积为模拟数据；占比经四舍五入</p>
        <button type="button" className="card-link" onClick={onViewParcels}>
          <span className="card-link-label">
            {selectedCrop ? `查看${selectedCropName}田块` : "查看田块"} · {selectedCrop ? filteredFieldCount : fieldCount} 块
          </span>
          <MaterialIcon name="arrow_forward" />
        </button>
      </div>

      <style jsx>{`
        .panel {
          pointer-events: auto;
          display: flex;
          flex-direction: column;
          min-height: 0;
          padding: 20px 24px;
          background: rgba(247, 252, 252, 0.94);
          border: 1px solid rgba(200, 221, 221, 0.8);
          border-radius: 16px;
          line-height: 1.2;
        }

        .industry-panel {
          grid-area: 2 / 1;
        }

        header {
          flex: none;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 8px;
          margin-bottom: 10px;
        }

        h2 {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 24px;
          font-weight: 600;
          line-height: 28px;
        }

        h2 :global(.material-symbols) {
          color: var(--accent);
          font-size: 28px;
          line-height: 28px;
        }

        header small {
          color: var(--muted);
          font-size: 16px;
        }

        .section-caption {
          color: var(--muted);
          font-size: 16px;
        }

        .stat-rows {
          flex: none;
          display: grid;
          gap: 10px;
          margin-top: 12px;
        }

        .card-data-row {
          display: grid;
          grid-template-columns: 1fr auto;
          padding: 6px 10px;
          font-size: 18px;
          text-align: left;
          background: transparent;
          border: 1px solid transparent;
          border-radius: 8px;
          cursor: pointer;
          color: var(--text);
        }

        .card-data-row:hover:not(:disabled) {
          background: var(--data-hover);
          border-color: var(--border);
        }

        .card-data-row[aria-pressed="true"],
        .card-data-row[aria-pressed="true"]:hover:not(:disabled) {
          background: var(--data-selected);
          border-color: var(--accent);
          box-shadow: inset 3px 0 var(--accent);
        }

        .card-data-row:active:not(:disabled) {
          background: var(--data-active);
        }

        .card-data-row strong {
          text-align: right;
          font-size: 18px;
          font-weight: 600;
        }

        .card-data-row strong small {
          margin-left: 4px;
        }

        .row-track {
          grid-column: 1 / -1;
          display: block;
          width: 100%;
          height: 14px;
          background: #e4eeed;
          border-radius: 4px;
        }

        .row-track i {
          display: block;
          height: 100%;
          border-radius: inherit;
        }

        .row-percentage {
          display: inline-block;
          min-width: 62px;
          color: var(--muted);
        }

        .note {
          color: var(--muted);
          font-size: 16px;
          line-height: 1.35;
        }

        .card-footer {
          flex: none;
          margin-top: auto;
          padding-top: 8px;
        }

        .card-link {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 8px;
          width: 100%;
          margin-top: 10px;
          padding: 14px 0 6px;
          font-size: 16px;
          color: var(--accent);
          text-align: left;
          background: transparent;
          border: 0;
          border-top: 1px solid var(--border);
          border-radius: 0;
          cursor: pointer;
        }

        .card-link-label {
          text-decoration: underline transparent;
          text-decoration-thickness: 1px;
          text-underline-offset: 4px;
          transition: text-decoration-color 0.16s;
        }

        .card-link:hover:not(:disabled) .card-link-label,
        .card-link:focus-visible .card-link-label {
          text-decoration-color: currentColor;
        }

        .card-link :global(.material-symbols) {
          border-radius: 50%;
          transition: background-color 0.16s, transform 0.16s;
        }

        .card-link:hover:not(:disabled) :global(.material-symbols),
        .card-link:focus-visible :global(.material-symbols) {
          background: var(--data-selected);
          transform: translateX(2px);
        }

        .card-link:active:not(:disabled) :global(.material-symbols) {
          background: var(--data-active);
          transform: none;
        }
      `}</style>
    </section>
  );
}
