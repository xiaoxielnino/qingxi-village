"use client";

import { useState } from "react";
import { MaterialIcon } from "./MaterialIcon";
import type { ServiceStats } from "@/data/dashboard";

interface ServicePanelProps {
  stats: ServiceStats;
  servicePointCount: number;
}

interface TooltipState {
  visible: boolean;
  month: string;
  received: number;
  completed: number;
  x: number;
  y: number;
}

export function ServicePanel({ stats, servicePointCount }: ServicePanelProps) {
  const [tooltip, setTooltip] = useState<TooltipState>({
    visible: false, month: "", received: 0, completed: 0, x: 0, y: 0,
  });
  
  const chartHeight = 158;
  const chartWidth = 350;
  const barWidth = 10;
  const barGap = 15;
  const paddingLeft = 38;
  const paddingTop = 37;
  const paddingBottom = 24;
  const chartAreaHeight = chartHeight - paddingTop - paddingBottom;
  
  const maxValue = Math.ceil(Math.max(...stats.monthlyStats.map(m => Math.max(m.received, m.completed))) / 50) * 50 + 49;
  const yScale = chartAreaHeight / maxValue;
  
  const monthWidth = (chartWidth - paddingLeft) / stats.monthlyStats.length;

  const handleBarHover = (month: { month: string; label: string; received: number; completed: number }, x: number, y: number) => {
    setTooltip({
      visible: true,
      month: month.label,
      received: month.received,
      completed: month.completed,
      x,
      y,
    });
  };

  const hideTooltip = () => {
    setTooltip((prev) => ({ ...prev, visible: false }));
  };

  return (
    <section className="panel service-panel" aria-labelledby="service-title">
      <header>
        <h2 id="service-title">
          <MaterialIcon name="support_agent" /> 便民服务
        </h2>
        <small>全村统计</small>
      </header>

      <div className="service-metrics">
        <div className="primary-metric">
          <span>本期办结率</span>
          <strong>{stats.completionRate.toFixed(1)}%</strong>
        </div>
        <div>
          <span>本期受理</span>
          <strong>{stats.received} <small>件</small></strong>
        </div>
        <div>
          <span>本期已办结</span>
          <strong>{stats.completed} <small>件</small></strong>
        </div>
      </div>

      <h3>
        受理月份统计 <small>9月截至20日</small>
      </h3>

      <div 
        className="stats-chart" 
        role="img" 
        aria-label={stats.monthlyStats.map(m => 
          `${m.month}，受理 ${m.received} 件，已办结 ${m.completed} 件`
        ).join('；')}
        onMouseLeave={hideTooltip}
      >
        <svg width={chartWidth} height={chartHeight} viewBox={`0 0 ${chartWidth} ${chartHeight}`}>
          {/* Grid lines */}
          <path d={`M${paddingLeft} ${paddingTop + chartAreaHeight - 100 * yScale}H${chartWidth - 8}`} fill="none" stroke="#e2ecec" />
          <path d={`M${paddingLeft} ${paddingTop + chartAreaHeight - 200 * yScale}H${chartWidth - 8}`} fill="none" stroke="#e2ecec" />
          
          {/* Y axis */}
          <text x={paddingLeft - 8} y={paddingTop} textAnchor="end" dominantBaseline="central" fill="#123c4a" fontSize="16">件</text>
          <path d={`M${paddingLeft} ${paddingTop + chartAreaHeight}H${chartWidth - 8}`} fill="none" stroke="#c5d9d8" strokeLinecap="round" />
          <text x={paddingLeft - 8} y={paddingTop + chartAreaHeight} textAnchor="end" dominantBaseline="central" fill="#123c4a" fontSize="16">0</text>
          <text x={paddingLeft - 8} y={paddingTop + chartAreaHeight - 100 * yScale} textAnchor="end" dominantBaseline="central" fill="#123c4a" fontSize="16">100</text>
          <text x={paddingLeft - 8} y={paddingTop + chartAreaHeight - 200 * yScale} textAnchor="end" dominantBaseline="central" fill="#123c4a" fontSize="16">200</text>
          <text x={paddingLeft - 8} y={paddingTop} textAnchor="end" dominantBaseline="central" fill="#123c4a" fontSize="16">{maxValue}</text>

          {/* Bars and labels */}
          {stats.monthlyStats.map((month, idx) => {
            const x = paddingLeft + monthWidth * idx + monthWidth / 2;
            const receivedHeight = month.received * yScale;
            const completedHeight = month.completed * yScale;
            const barY = paddingTop + chartAreaHeight;

            return (
              <g 
                key={month.month}
                onMouseEnter={() => handleBarHover(month, x, paddingTop + chartAreaHeight - Math.max(receivedHeight, completedHeight) - 10)}
                style={{ cursor: "pointer" }}
              >
                {/* Hover area */}
                <rect 
                  x={x - monthWidth/2} 
                  y={paddingTop} 
                  width={monthWidth} 
                  height={chartAreaHeight + 20} 
                  fill="transparent"
                />
                
                {/* X axis label */}
                <text x={x} y={chartHeight - 8} textAnchor="middle" dominantBaseline="central" fill="#123c4a" fontSize="16">
                  {month.label}
                </text>
                
                {/* Received bar (blue) */}
                <rect 
                  x={x - barWidth - barGap/2} 
                  y={barY - receivedHeight} 
                  width={barWidth} 
                  height={receivedHeight} 
                  rx={3}
                  fill="#499fd4" 
                />
                
                {/* Completed bar (green) */}
                <rect 
                  x={x + barGap/2} 
                  y={barY - completedHeight} 
                  width={barWidth} 
                  height={completedHeight} 
                  rx={3}
                  fill="#62ae72" 
                />

                {/* Value labels for last month */}
                {idx === stats.monthlyStats.length - 1 && (
                  <>
                    <text x={x - barWidth/2 - barGap/2} y={barY - receivedHeight - 8} textAnchor="middle" dominantBaseline="central" fill="#123c4a" fontSize="16">
                      {month.received}
                    </text>
                    <text x={x + barWidth/2 + barGap/2} y={barY - completedHeight - 8} textAnchor="middle" dominantBaseline="central" fill="#123c4a" fontSize="16">
                      {month.completed}
                    </text>
                  </>
                )}
              </g>
            );
          })}

          {/* Legend */}
          <g transform={`translate(${chartWidth - 123}, 8)`}>
            <rect x={0} y={0} width={10} height={10} rx={2.5} fill="#499fd4" />
            <text x={15} y={5} dominantBaseline="central" fill="#123c4a" fontSize="16">受理</text>
            <rect x={55} y={0} width={10} height={10} rx={2.5} fill="#62ae72" />
            <text x={70} y={5} dominantBaseline="central" fill="#123c4a" fontSize="16">已办结</text>
          </g>
        </svg>
        
        {tooltip.visible && (
          <div 
            className="chart-tooltip"
            style={{ left: tooltip.x, top: tooltip.y }}
          >
            <strong>{tooltip.month}</strong>
            <div className="tooltip-row">
              <span className="dot received" /> 受理 <span className="value">{tooltip.received}</span>
            </div>
            <div className="tooltip-row">
              <span className="dot completed" /> 已办结 <span className="value">{tooltip.completed}</span>
            </div>
          </div>
        )}
      </div>

      <div className="card-footer">
        <p className="note">9月截至20日；办结按受理月份归属。</p>
        <div className="period-link">
          <small>
            <span aria-hidden="true">09.01—09.20</span>
            <span className="sr-only">统计期间 2026-09-01 至 2026-09-20</span>
          </small>
          <button type="button" className="card-link">
            <span className="card-link-label">服务点 · {servicePointCount} 处</span>
            <MaterialIcon name="arrow_forward" />
          </button>
        </div>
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

        .service-panel {
          grid-area: 1 / 3;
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

        .service-metrics {
          display: grid;
          grid-template-columns: 1.3fr 1fr 1fr;
          align-items: end;
          gap: 12px;
        }

        .service-metrics span {
          display: block;
          color: var(--muted);
          font-size: 16px;
          white-space: nowrap;
        }

        .service-metrics strong {
          display: block;
          margin-top: 4px;
          font-size: 24px;
          white-space: nowrap;
        }

        .primary-metric strong {
          color: var(--accent);
          font-size: 34px;
          line-height: 1.15;
        }

        h3 {
          margin: 10px 0 4px;
          font-size: 18px;
          font-weight: 600;
          line-height: 24px;
        }

        h3 small {
          float: right;
          color: var(--muted);
          font-size: 14px;
          font-weight: 400;
        }

        .stats-chart {
          flex: none;
          width: 100%;
          height: 158px;
          position: relative;
        }

        .stats-chart svg {
          display: block;
          font-family: "PingFang SC", "Microsoft YaHei", sans-serif;
        }

        .chart-tooltip {
          position: absolute;
          transform: translate(-50%, -100%) translateY(-8px);
          padding: 10px 14px;
          font-size: 14px;
          line-height: 1.5;
          background: rgba(247, 252, 252, 0.98);
          border: 1px solid var(--border);
          border-radius: 10px;
          box-shadow: 0 4px 16px rgba(18, 60, 74, 0.15);
          pointer-events: none;
          z-index: 10;
        }

        .chart-tooltip strong {
          display: block;
          font-weight: 600;
          margin-bottom: 6px;
        }

        .tooltip-row {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .tooltip-row .value {
          font-weight: 600;
          margin-left: auto;
        }

        .tooltip-row .dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          flex: none;
        }

        .tooltip-row .dot.received {
          background: #499fd4;
        }

        .tooltip-row .dot.completed {
          background: #62ae72;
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
