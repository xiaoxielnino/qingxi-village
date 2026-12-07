"use client";

import { MaterialIcon } from "./MaterialIcon";

interface HeaderProps {
  reportDate: string;
  isSimulated: boolean;
}

export function Header({ reportDate, isSimulated }: HeaderProps) {
  return (
    <header className="page-header">
      <div className="brand">
        <MaterialIcon name="landscape" className="brand-icon" />
        <h1>青溪村 · 数字乡村治理中心</h1>
      </div>
      <div className="report-date">
        统计截至 {reportDate}
        {isSimulated && <span>模拟数据</span>}
      </div>

      <style jsx>{`
        .page-header {
          z-index: var(--z-header);
          pointer-events: none;
          display: flex;
          align-items: center;
          gap: 28px;
          position: relative;
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .brand :global(.brand-icon) {
          color: var(--chart-accent);
          font-size: 56px;
        }

        h1 {
          font-size: 38px;
          font-weight: 650;
          letter-spacing: 1px;
        }

        .report-date {
          color: var(--muted);
          font-size: 16px;
        }

        .report-date span {
          display: inline-block;
          margin-left: 14px;
          padding: 4px 10px;
          background: #daeae6;
          border-radius: 12px;
        }
      `}</style>
    </header>
  );
}
