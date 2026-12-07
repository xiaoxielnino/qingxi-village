"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface TooltipProps {
  children: ReactNode;
  content: ReactNode;
  delay?: number;
  position?: "top" | "bottom" | "left" | "right";
}

export function Tooltip({
  children,
  content,
  delay = 700,
  position = "top",
}: TooltipProps) {
  const [isVisible, setIsVisible] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout>>(null);
  const triggerRef = useRef<HTMLDivElement>(null);

  const show = () => {
    timerRef.current = setTimeout(() => setIsVisible(true), delay);
  };

  const hide = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setIsVisible(false);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  return (
    <span 
      ref={triggerRef}
      className="tooltip-trigger"
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
    >
      {children}
      {isVisible && (
        <span className={`tooltip tooltip-${position}`}>
          {content}
        </span>
      )}

      <style jsx>{`
        .tooltip-trigger {
          display: inline-flex;
          position: relative;
        }

        .tooltip {
          position: absolute;
          z-index: 10000;
          padding: 8px 12px;
          white-space: nowrap;
          font-size: 14px;
          font-weight: 400;
          line-height: 1.4;
          color: #fff;
          background: var(--text);
          border-radius: 8px;
          box-shadow: 0 4px 16px rgba(18, 60, 74, 0.25);
          pointer-events: none;
        }

        .tooltip-top {
          bottom: calc(100% + 8px);
          left: 50%;
          transform: translateX(-50%);
        }

        .tooltip-bottom {
          top: calc(100% + 8px);
          left: 50%;
          transform: translateX(-50%);
        }

        .tooltip-left {
          right: calc(100% + 8px);
          top: 50%;
          transform: translateY(-50%);
        }

        .tooltip-right {
          left: calc(100% + 8px);
          top: 50%;
          transform: translateY(-50%);
        }
      `}</style>
    </span>
  );
}

interface ChartTooltipProps {
  month: string;
  received: number;
  resolved: number;
  x: number;
  y: number;
}

export function ChartTooltip({ month, received, resolved, x, y }: ChartTooltipProps) {
  return (
    <div 
      className="chart-tooltip" 
      style={{ left: x, top: y }}
    >
      <span className="chart-tooltip-month">{month}</span>
      <div className="chart-tooltip-row">
        <span className="chart-tooltip-dot received" />
        <span>受理</span>
        <strong>{received}</strong>
      </div>
      <div className="chart-tooltip-row">
        <span className="chart-tooltip-dot resolved" />
        <span>已办结</span>
        <strong>{resolved}</strong>
      </div>

      <style jsx>{`
        .chart-tooltip {
          position: absolute;
          z-index: 100;
          padding: 10px 14px;
          font-size: 14px;
          line-height: 1.5;
          background: rgba(247, 252, 252, 0.98);
          border: 1px solid var(--border);
          border-radius: 10px;
          box-shadow: 0 4px 16px rgba(18, 60, 74, 0.15);
          pointer-events: none;
          transform: translate(-50%, -100%) translateY(-8px);
        }

        .chart-tooltip-month {
          display: block;
          font-weight: 600;
          margin-bottom: 6px;
        }

        .chart-tooltip-row {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .chart-tooltip-row span {
          flex: 1;
        }

        .chart-tooltip-row strong {
          font-weight: 600;
          color: var(--text);
        }

        .chart-tooltip-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          flex: none;
        }

        .chart-tooltip-dot.received {
          background: #41b8b8;
        }

        .chart-tooltip-dot.resolved {
          background: #9ed655;
        }
      `}</style>
    </div>
  );
}
