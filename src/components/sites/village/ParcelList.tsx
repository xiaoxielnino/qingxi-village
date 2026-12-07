"use client";

import { useState, useMemo } from "react";
import { MaterialIcon } from "./MaterialIcon";
import type { Field } from "@/data/dashboard";

interface ParcelListProps {
  parcels: Field[];
  selectedCrop: string | null;
  isOpen: boolean;
  onClose: () => void;
  onParcelSelect: (parcelId: string) => void;
  selectedParcel: string | null;
  groupNames: Record<string, string>;
  cropNames: Record<string, string>;
}

const PAGE_SIZE = 4;

export function ParcelList({
  parcels,
  selectedCrop,
  isOpen,
  onClose,
  onParcelSelect,
  selectedParcel,
  groupNames,
  cropNames,
}: ParcelListProps) {
  const [currentPage, setCurrentPage] = useState(1);

  const filteredParcels = useMemo(() => {
    if (!selectedCrop) return parcels;
    return parcels.filter(p => p.cropId === selectedCrop);
  }, [parcels, selectedCrop]);

  const totalPages = Math.ceil(filteredParcels.length / PAGE_SIZE);
  
  // Clamp current page to valid range when filter changes
  const validPage = Math.min(currentPage, Math.max(1, totalPages));
  if (validPage !== currentPage && validPage > 0) {
    setCurrentPage(validPage);
  }
  
  const currentParcels = useMemo(() => {
    const start = (validPage - 1) * PAGE_SIZE;
    return filteredParcels.slice(start, start + PAGE_SIZE);
  }, [filteredParcels, validPage]);

  if (!isOpen) return null;

  const cropLabel = selectedCrop ? cropNames[selectedCrop] : "全部";

  return (
    <div className="parcel-list" id="parcel-list">
      <header className="list-header">
        <div>
          <span className="label-eyebrow">示意田块</span>
          <h2>
            {cropLabel}田块 <span className="list-count">{filteredParcels.length}块</span>
          </h2>
        </div>
        <button type="button" aria-label="关闭" onClick={onClose}>
          <MaterialIcon name="close" />
        </button>
      </header>

      <p className="list-note">面积为模拟数据，面积经四舍五入</p>

      <div className="paged-list">
        <div className="paged-items" style={{ "--page-size": PAGE_SIZE } as React.CSSProperties}>
          {currentParcels.map((parcel) => (
            <button
              key={parcel.id}
              type="button"
              className="list-row"
              aria-pressed={selectedParcel === parcel.id}
              onClick={() => onParcelSelect(parcel.id)}
            >
              <span className="list-row-icon">
                <MaterialIcon name="eco" />
              </span>
              <span className="list-row-copy">
                <span className="list-row-title">{parcel.name}</span>
                <small>{groupNames[parcel.groupId]} · {parcel.area}亩</small>
              </span>
              <MaterialIcon name="chevron_right" />
            </button>
          ))}
        </div>

        <div className="pagination">
          <button
            type="button"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
          >
            上一页
          </button>
          <span>{currentPage} / {totalPages} 页 · 共 {filteredParcels.length} 条</span>
          <button
            type="button"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(currentPage + 1)}
          >
            下一页
          </button>
        </div>
      </div>

      <style jsx>{`
        .parcel-list {
          position: absolute;
          top: 80px;
          left: 0;
          width: 400px;
          max-height: 480px;
          z-index: var(--z-list);
          display: flex;
          flex-direction: column;
          padding: 24px;
          background: rgba(247, 252, 252, 0.98);
          border: 1px solid var(--border);
          border-radius: 24px;
          box-shadow: 0 16px 40px rgba(18, 60, 74, 0.15), inset 0 1px #fff;
          pointer-events: auto;
        }

        .list-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 10px;
          padding-bottom: 14px;
          border-bottom: 1px solid var(--border);
        }

        h2 {
          display: flex;
          align-items: center;
          gap: 10px;
          margin: 0;
          font-size: 22px;
          line-height: 26px;
        }

        .label-eyebrow {
          display: block;
          color: var(--muted);
          font-size: 14px;
          font-weight: 400;
          margin-bottom: 4px;
        }

        .list-count {
          background: var(--data-selected);
          color: var(--accent);
          padding: 3px 8px;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 500;
          line-height: 18px;
          flex: none;
        }

        .list-header button {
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

        .list-header button:hover:not(:disabled) {
          color: var(--accent);
          background: var(--data-hover);
          border-color: var(--border);
        }

        .list-note {
          color: var(--muted);
          margin: 10px 0 0;
          font-size: 14px;
          line-height: 20px;
        }

        .paged-list {
          display: flex;
          flex-direction: column;
          flex: 1;
          min-height: 0;
        }

        .paged-items {
          display: grid;
          grid-template-rows: repeat(var(--page-size), minmax(0, 1fr));
          gap: 8px;
          flex: 1;
          margin: 12px 0;
          min-height: 0;
        }

        .list-row {
          display: flex;
          align-items: center;
          gap: 12px;
          width: 100%;
          min-width: 0;
          min-height: 0;
          padding: 10px 12px;
          text-align: left;
          font-size: 18px;
          line-height: 1.2;
          color: var(--text);
          background: var(--data-hover);
          border: 1px solid transparent;
          border-radius: 10px;
          cursor: pointer;
        }

        .list-row:hover:not(:disabled) {
          background: var(--data-selected);
          border-color: var(--border);
        }

        .list-row[aria-pressed="true"],
        .list-row[aria-pressed="true"]:hover:not(:disabled) {
          background: var(--data-selected);
          border-color: var(--accent);
          box-shadow: inset 3px 0 var(--accent);
        }

        .list-row:active:not(:disabled) {
          background: var(--data-active);
        }

        .list-row-icon {
          display: grid;
          place-items: center;
          width: 36px;
          height: 36px;
          background: var(--data-selected);
          color: var(--accent);
          border-radius: 10px;
          flex: none;
        }

        .list-row-copy {
          flex: 1;
          min-width: 0;
          display: block;
        }

        .list-row-title {
          display: block;
          font-size: 18px;
          font-weight: 550;
          line-height: 22px;
          white-space: nowrap;
          text-overflow: ellipsis;
          overflow: hidden;
        }

        .list-row small {
          display: block;
          color: var(--muted);
          margin-top: 2px;
          font-size: 14px;
          line-height: 18px;
        }

        .list-row > :global(.material-symbols) {
          color: var(--accent);
          opacity: 0.65;
          font-size: 18px;
        }

        .pagination {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 8px;
          padding-top: 12px;
          border-top: 1px solid var(--border);
          font-size: 14px;
          flex: none;
        }

        .pagination button {
          padding: 6px 10px;
          font-size: 14px;
          background: var(--data-hover);
          border: 1px solid var(--border);
          border-radius: 10px;
          cursor: pointer;
        }

        .pagination button:hover:not(:disabled) {
          background: var(--data-selected);
          color: var(--accent);
        }

        .pagination button:active:not(:disabled) {
          background: var(--data-active);
        }

        .pagination button:disabled {
          opacity: 0.55;
          cursor: not-allowed;
        }
      `}</style>
    </div>
  );
}
