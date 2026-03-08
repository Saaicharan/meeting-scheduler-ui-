import React from "react";
import { X, Filter } from "lucide-react";
import { MOCK_ROOMS, type RoomStatus } from "../mockData";

export interface FilterState {
  statuses: RoomStatus[];
  campuses: string[];
  capacity: "small" | "medium" | "large" | null;
}

const STATUS_OPTIONS: { value: RoomStatus; label: string; dot: string; activeBg: string; activeText: string }[] = [
  { value: "Available",    label: "Available",    dot: "bg-[#92c353]", activeBg: "bg-[#92c353]/15 border-[#92c353]/40", activeText: "text-[#92c353]" },
  { value: "Booked",       label: "In use",       dot: "bg-[#6264a7]", activeBg: "bg-[#6264a7]/15 border-[#6264a7]/40", activeText: "text-[#7b83eb]" },
  { value: "Ending Soon",  label: "Ending soon",  dot: "bg-[#ffaa44]", activeBg: "bg-[#ffaa44]/15 border-[#ffaa44]/40", activeText: "text-[#ffaa44]" },
  { value: "Overdue",      label: "Overdue",      dot: "bg-[#c4314b]", activeBg: "bg-[#c4314b]/15 border-[#c4314b]/40", activeText: "text-[#c4314b]" },
];

const CAPACITY_OPTIONS: { value: "small" | "medium" | "large"; label: string }[] = [
  { value: "small",  label: "≤ 25" },
  { value: "medium", label: "26–40" },
  { value: "large",  label: "41+" },
];

interface FilterBarProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  matchCount: number;
}

const ALL_CAMPUSES = [...new Set(MOCK_ROOMS.map((r) => r.campus))].sort();

export function FilterBar({ filters, onChange, matchCount }: FilterBarProps) {
  const hasFilters = filters.statuses.length > 0 || filters.campuses.length > 0 || filters.capacity !== null;

  const toggleStatus = (status: RoomStatus) => {
    const next = filters.statuses.includes(status)
      ? filters.statuses.filter((s) => s !== status)
      : [...filters.statuses, status];
    onChange({ ...filters, statuses: next });
  };

  const toggleCampus = (campus: string) => {
    const next = filters.campuses.includes(campus)
      ? filters.campuses.filter((c) => c !== campus)
      : [...filters.campuses, campus];
    onChange({ ...filters, campuses: next });
  };

  const setCapacity = (cap: "small" | "medium" | "large") => {
    onChange({ ...filters, capacity: filters.capacity === cap ? null : cap });
  };

  const clearAll = () => onChange({ statuses: [], campuses: [], capacity: null });

  return (
    <div className="bg-[#292828] border border-[#3b3a39] rounded px-4 py-3">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        {/* Filter icon */}
        <div className="flex items-center gap-1.5 text-[#8a8886]">
          <Filter size={14} />
          <span className="text-[12px] font-semibold uppercase tracking-wide">Filters</span>
        </div>

        <div className="w-px h-5 bg-[#3b3a39]" />

        {/* Status */}
        <div className="flex items-center gap-1.5">
          {STATUS_OPTIONS.map((opt) => {
            const active = filters.statuses.includes(opt.value);
            return (
              <button
                key={opt.value}
                onClick={() => toggleStatus(opt.value)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-[5px] rounded text-[12px] font-semibold border transition-colors ${
                  active
                    ? `${opt.activeBg} ${opt.activeText}`
                    : "border-transparent text-[#c8c6c4] hover:bg-[#3d3d3d]"
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${opt.dot}`} />
                {opt.label}
              </button>
            );
          })}
        </div>

        <div className="w-px h-5 bg-[#3b3a39]" />

        {/* Campus */}
        <div className="flex items-center gap-1.5">
          <span className="text-[11px] font-semibold text-[#8a8886] uppercase tracking-wide mr-0.5">Campus</span>
          {ALL_CAMPUSES.map((campus) => {
            const active = filters.campuses.includes(campus);
            return (
              <button
                key={campus}
                onClick={() => toggleCampus(campus)}
                className={`px-2.5 py-[5px] rounded text-[12px] font-semibold border transition-colors ${
                  active
                    ? "border-[#6264a7]/40 bg-[#6264a7]/15 text-[#7b83eb]"
                    : "border-transparent text-[#c8c6c4] hover:bg-[#3d3d3d]"
                }`}
              >
                {campus.replace("Campus ", "C")}
              </button>
            );
          })}
        </div>

        <div className="w-px h-5 bg-[#3b3a39]" />

        {/* Capacity */}
        <div className="flex items-center gap-1.5">
          <span className="text-[11px] font-semibold text-[#8a8886] uppercase tracking-wide mr-0.5">Seats</span>
          {CAPACITY_OPTIONS.map((opt) => {
            const active = filters.capacity === opt.value;
            return (
              <button
                key={opt.value}
                onClick={() => setCapacity(opt.value)}
                className={`px-2.5 py-[5px] rounded text-[12px] font-semibold border transition-colors ${
                  active
                    ? "border-[#6264a7]/40 bg-[#6264a7]/15 text-[#7b83eb]"
                    : "border-transparent text-[#c8c6c4] hover:bg-[#3d3d3d]"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results row */}
      <div className="flex items-center justify-between mt-2.5 pt-2.5 border-t border-[#3b3a39]">
        <span className="text-[12px] text-[#8a8886]">
          <span className="text-[#c8c6c4] font-semibold">{matchCount}</span> room{matchCount !== 1 ? "s" : ""} found
        </span>
        {hasFilters && (
          <button
            onClick={clearAll}
            className="inline-flex items-center gap-1 text-[12px] text-[#6264a7] hover:text-[#7b83eb] font-semibold transition-colors"
          >
            <X size={12} />
            Clear all
          </button>
        )}
      </div>
    </div>
  );
}
