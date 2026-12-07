"use client";

import { MaterialIcon } from "./MaterialIcon";

interface MetricData {
  icon: string;
  label: string;
  value: number;
  unit: string;
}

interface TopMetricsProps {
  population: number;
  households: number;
  cropArea: number;
  servicePoints: number;
}

export function TopMetrics({ population, households, cropArea, servicePoints }: TopMetricsProps) {
  const metrics: MetricData[] = [
    { icon: "group", label: "常住人口", value: population, unit: "人" },
    { icon: "home", label: "常住住户", value: households, unit: "户" },
    { icon: "eco", label: "在田作物面积", value: cropArea, unit: "亩" },
    { icon: "location_on", label: "公共服务点", value: servicePoints, unit: "处" },
  ];

  return (
    <div className="top-metrics" aria-label="全村指标" aria-busy="false">
      {metrics.map((metric) => (
        <div key={metric.icon} className="metric">
          <MaterialIcon name={metric.icon} className="metric-icon" />
          <div>
            <span>{metric.label}</span>
            <strong>
              {metric.value.toLocaleString()} <small>{metric.unit}</small>
            </strong>
          </div>
        </div>
      ))}

      <style jsx>{`
        .top-metrics {
          position: absolute;
          top: 118px;
          left: 452px;
          width: 1016px;
          z-index: var(--z-header);
          pointer-events: none;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 8px;
          background: rgba(247, 252, 252, 0.94);
          border-radius: 12px;
        }

        .metric {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 12px;
          padding: 8px 0;
          border-right: 1px solid var(--border);
        }

        .metric:last-child {
          border: 0;
        }

        .metric :global(.metric-icon) {
          color: var(--accent);
          font-size: 40px;
        }

        .metric div > span {
          display: block;
          color: var(--muted);
          font-size: 16px;
          margin-bottom: 4px;
        }

        .metric strong {
          display: block;
          font-size: 34px;
          line-height: 1.2;
          white-space: nowrap;
        }

        .metric strong small {
          font-size: 16px;
          font-weight: 400;
          margin-left: 5px;
        }
      `}</style>
    </div>
  );
}
