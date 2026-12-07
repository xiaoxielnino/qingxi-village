"use client";

import { MaterialIcon } from "./MaterialIcon";
import type { EnvironmentIssue } from "@/data/dashboard";

interface EnvironmentPanelProps {
  total: number;
  unresolved: number;
  byStatus: Record<string, number>;
  recentIssues: EnvironmentIssue[];
  selectedStatus: string | null;
  onStatusSelect: (status: string | null) => void;
  selectedIssue: string | null;
  onIssueSelect: (issueId: string | null) => void;
}

const statusConfig = [
  { key: "pending", label: "待处理", color: "#687e97" },
  { key: "processing", label: "处理中", color: "#499fd4" },
  { key: "review", label: "待复核", color: "#c48a16" },
  { key: "completed", label: "已办结", color: "#159f9b" },
];

export function EnvironmentPanel({ 
  total,
  unresolved,
  byStatus,
  recentIssues,
  selectedStatus,
  onStatusSelect,
  selectedIssue,
  onIssueSelect
}: EnvironmentPanelProps) {
  const unresolvedIssues = recentIssues.filter(i => i.status !== "completed").slice(0, 3);

  return (
    <section className="panel environment-panel" aria-labelledby="environment-title">
      <header>
        <h2 id="environment-title">
          <MaterialIcon name="forest" /> 人居环境
        </h2>
        <small>全村统计</small>
      </header>

      <div className="environment-total">
        <div>
          <span>未办结</span>
          <strong>{unresolved} <small>件</small></strong>
        </div>
        <span>本期问题 {total} 件</span>
      </div>

      <ul className="status-legend">
        {statusConfig.map(status => (
          <li key={status.key}>
            <button
              type="button"
              aria-label={`查看${status.label}问题 · ${byStatus[status.key] || 0} 件`}
              aria-pressed={selectedStatus === status.key}
              onClick={() => onStatusSelect(selectedStatus === status.key ? null : status.key)}
            >
              <i style={{ background: status.color }} />
              {status.label} {byStatus[status.key] || 0}
            </button>
          </li>
        ))}
      </ul>

      <h3>近期未办结问题</h3>

      <div className="priority-list">
        {unresolvedIssues.map(issue => (
          <button
            key={issue.id}
            type="button"
            className="card-data-row"
            aria-label={`${issue.location}，${issue.category}，${issue.statusLabel}`}
            aria-pressed={selectedIssue === issue.id}
            data-issue={issue.id}
            onClick={() => onIssueSelect(selectedIssue === issue.id ? null : issue.id)}
          >
            <span>
              <strong>{issue.location}</strong>
              <small>{issue.category}</small>
            </span>
            <span className="issue-status">{issue.statusLabel}</span>
          </button>
        ))}
      </div>

      <div className="card-footer period-link">
        <small>
          <span aria-hidden="true">09.01—09.20</span>
          <span className="sr-only">统计期间 2026-09-01 至 2026-09-20</span>
        </small>
        <button type="button" className="card-link">
          <span className="card-link-label">查看全部</span>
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

        .environment-panel {
          grid-area: 2 / 3;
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

        .environment-total {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 16px;
        }

        .environment-total > div {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .environment-total strong {
          color: #9b6810;
          font-size: 34px;
          line-height: 1.15;
        }

        .environment-total > span {
          color: var(--muted);
        }

        .status-legend {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 6px 14px;
          margin: 8px 0 0;
          padding: 0;
          list-style: none;
          font-size: 16px;
        }

        .status-legend li {
          display: flex;
          align-items: center;
          gap: 5px;
        }

        .status-legend button {
          display: flex;
          align-items: center;
          gap: 5px;
          width: 100%;
          padding: 3px 5px;
          font-size: 16px;
          text-align: left;
          background: transparent;
          border: 1px solid transparent;
          cursor: pointer;
          border-radius: 8px;
          color: var(--text);
        }

        .status-legend button:hover:not(:disabled) {
          background: var(--data-hover);
          border-color: var(--border);
        }

        .status-legend button[aria-pressed="true"],
        .status-legend button[aria-pressed="true"]:hover:not(:disabled) {
          background: var(--data-selected);
          border-color: var(--accent);
        }

        .status-legend i {
          display: inline-block;
          flex: none;
          width: 9px;
          height: 9px;
          border-radius: 50%;
        }

        h3 {
          margin: 10px 0 6px;
          font-size: 18px;
          font-weight: 600;
          line-height: 24px;
        }

        .priority-list {
          display: grid;
          gap: 4px;
        }

        .priority-list button {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          padding: 4px 0;
          text-align: left;
          background: transparent;
          border: 0;
          border-bottom: 1px solid var(--border);
          border-radius: 0;
          cursor: pointer;
          color: var(--text);
        }

        .priority-list button > span:first-child {
          min-width: 0;
        }

        .priority-list strong,
        .priority-list small {
          display: block;
          white-space: nowrap;
          text-overflow: ellipsis;
          overflow: hidden;
        }

        .priority-list strong {
          font-size: 16px;
          font-weight: 500;
        }

        .priority-list small {
          color: var(--muted);
          margin-top: 2px;
          font-size: 16px;
          line-height: 1.2;
        }

        .issue-status {
          white-space: nowrap;
          font-size: 16px;
        }

        .card-footer {
          flex: none;
          margin-top: auto;
          padding-top: 8px;
        }

        .period-link {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 8px;
        }

        .period-link > small {
          color: var(--muted);
          font-size: 16px;
        }

        .card-link {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 6px 0;
          font-size: 16px;
          color: var(--accent);
          text-align: left;
          background: transparent;
          border: 0;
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
