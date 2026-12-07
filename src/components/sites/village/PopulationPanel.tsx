"use client";

import { MaterialIcon } from "./MaterialIcon";
import type { VillageGroup, AgeGroup } from "@/data/dashboard";

interface PopulationPanelProps {
  groups: VillageGroup[];
  ageStructure: AgeGroup[];
  selectedGroup: string | null;
  onGroupSelect: (groupId: string | null) => void;
}

export function PopulationPanel({ 
  groups, 
  ageStructure, 
  selectedGroup, 
  onGroupSelect 
}: PopulationPanelProps) {
  const maxPopulation = Math.max(...groups.map(g => g.population));

  return (
    <section className="panel population-panel" aria-labelledby="population-title">
      <header>
        <h2 id="population-title">
          <MaterialIcon name="group" /> 人口分布
        </h2>
        <small>全村统计</small>
      </header>

      <div className="stat-rows population-rows" aria-label="村组入口">
        {groups.map((group) => (
          <button
            key={group.id}
            type="button"
            className="card-data-row"
            aria-label={`${group.name} ${group.population} 人，查看村组`}
            aria-pressed={selectedGroup === group.id}
            data-group={group.id}
            onClick={() => onGroupSelect(selectedGroup === group.id ? null : group.id)}
          >
            <span>{group.name}</span>
            <span className="row-track" aria-hidden="true">
              <i style={{ 
                width: `${(group.population / maxPopulation) * 100}%`, 
                background: group.color 
              }} />
            </span>
            <strong>{group.population} <small>人</small></strong>
          </button>
        ))}
      </div>

      <h3>年龄结构</h3>
      <div className="segment-bar" aria-hidden="true">
        {ageStructure.map((age, idx) => (
          <span 
            key={idx} 
            style={{ background: age.color, flex: `${age.count} 1 0%` }} 
          />
        ))}
      </div>

      <ul className="age-legend">
        {ageStructure.map((age, idx) => (
          <li key={idx}>
            <span>
              <i style={{ background: age.color }} /> {age.range}
            </span>
            <strong>{age.count.toLocaleString()} <small>人</small></strong>
            <small>{age.percentage}%</small>
          </li>
        ))}
      </ul>

      <p className="note card-footer">占比经四舍五入，合计可能不等于 100%</p>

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

        .population-panel {
          grid-area: 1 / 1;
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

        .stat-rows {
          flex: none;
          display: grid;
          gap: 6px;
        }

        .card-data-row {
          display: grid;
          grid-template-columns: 58px 1fr 78px;
          align-items: center;
          gap: 8px;
          height: 32px;
          padding: 4px 10px;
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
          display: block;
          height: 14px;
          background: #e4eeed;
          border-radius: 4px;
        }

        .row-track i {
          display: block;
          height: 100%;
          border-radius: inherit;
        }

        h3 {
          margin: 10px 0 8px;
          font-size: 18px;
          font-weight: 600;
          line-height: 24px;
        }

        .segment-bar {
          flex: none;
          display: flex;
          height: 14px;
          background: #e4eeed;
          border-radius: 4px;
        }

        .segment-bar span {
          min-width: 0;
        }

        .segment-bar span:first-child {
          border-radius: 4px 0 0 4px;
        }

        .segment-bar span:last-child {
          border-radius: 0 4px 4px 0;
        }

        .age-legend {
          flex: none;
          display: grid;
          gap: 6px;
          margin: 8px 0;
          padding: 0;
          list-style: none;
          font-size: 16px;
        }

        .age-legend li {
          display: grid;
          grid-template-columns: 1fr 78px 58px;
          align-items: center;
          gap: 8px;
        }

        .age-legend li > span {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .age-legend i {
          display: inline-block;
          flex: none;
          width: 9px;
          height: 9px;
          border-radius: 50%;
        }

        .age-legend strong,
        .age-legend li > small {
          text-align: right;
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
      `}</style>
    </section>
  );
}
