import React, { useState, useMemo } from "react";
import { MOCK_ROOMS, getActiveMeeting, getRoomStatus, getGhostMeetings, type RoomStatus, type Room } from "../mockData";
import { format } from "date-fns";
import { Clock, LayoutGrid, List, Ghost } from "lucide-react";
import { RoomDetailPanel } from "../components/RoomDetailPanel";
import { FilterBar, type FilterState } from "../components/FilterBar";

const STATUS_CONFIG: Record<RoomStatus, { label: string; dot: string; bg: string; text: string; border: string }> = {
  Available:     { label: "Available",   dot: "bg-[#92c353]", bg: "bg-[#92c353]/10", text: "text-[#92c353]", border: "border-l-[#92c353]" },
  Booked:        { label: "In use",      dot: "bg-[#6264a7]", bg: "bg-[#6264a7]/10", text: "text-[#7b83eb]", border: "border-l-[#6264a7]" },
  "Ending Soon": { label: "Ending soon", dot: "bg-[#ffaa44]", bg: "bg-[#ffaa44]/10", text: "text-[#ffaa44]", border: "border-l-[#ffaa44]" },
  Overdue:       { label: "Overdue",     dot: "bg-[#c4314b]", bg: "bg-[#c4314b]/10", text: "text-[#c4314b]", border: "border-l-[#c4314b]" },
};

function StatusBadge({ status }: { status: RoomStatus }) {
  const cfg = STATUS_CONFIG[status];
  return (
    <span className={`inline-flex items-center gap-1.5 px-2 py-[3px] rounded text-[11px] font-semibold ${cfg.bg} ${cfg.text}`}>
      <span className={`w-[6px] h-[6px] rounded-full ${cfg.dot}`} />
      {cfg.label}
    </span>
  );
}

function matchesFilters(room: Room, filters: FilterState): boolean {
  const status = getRoomStatus(room.id);

  if (filters.statuses.length > 0 && !filters.statuses.includes(status)) return false;
  if (filters.campuses.length > 0 && !filters.campuses.includes(room.campus)) return false;
  if (filters.capacity) {
    if (filters.capacity === "small" && room.capacity > 25) return false;
    if (filters.capacity === "medium" && (room.capacity < 26 || room.capacity > 40)) return false;
    if (filters.capacity === "large" && room.capacity < 41) return false;
  }

  return true;
}

export function Dashboard() {
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"card" | "table">("card");
  const [filters, setFilters] = useState<FilterState>({ statuses: [], campuses: [], capacity: null });

  const now = new Date();
  const ghostMeetings = getGhostMeetings();

  const filteredRooms = useMemo(
    () => MOCK_ROOMS.filter((r) => matchesFilters(r, filters)),
    [filters],
  );

  const availableCount = MOCK_ROOMS.filter((r) => getRoomStatus(r.id) === "Available").length;
  const overdueCount = MOCK_ROOMS.filter((r) => getRoomStatus(r.id) === "Overdue").length;

  const selectedRoom = selectedRoomId ? MOCK_ROOMS.find((r) => r.id === selectedRoomId) ?? null : null;
  const selectedMeeting = selectedRoomId ? getActiveMeeting(selectedRoomId) : undefined;

  return (
    <div className="p-5 max-w-[1400px] mx-auto space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-[18px] font-semibold text-white flex items-center gap-2">
            Room Visibility Board
            <span className="inline-flex items-center gap-1 px-1.5 py-[1px] rounded text-[10px] font-semibold bg-[#92c353]/15 text-[#92c353] uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-[#92c353] animate-pulse" />
              Live
            </span>
          </h1>
          <p className="text-[#8a8886] text-[12px] mt-0.5 flex items-center gap-2">
            <Clock size={12} />
            {format(now, "EEEE, MMM d · h:mm a")}
            <span className="text-[#3b3a39]">|</span>
            {MOCK_ROOMS.length} rooms
            <span className="text-[#3b3a39]">·</span>
            <span className="text-[#92c353]">{availableCount} available</span>
            {overdueCount > 0 && (
              <>
                <span className="text-[#3b3a39]">·</span>
                <span className="text-[#c4314b]">{overdueCount} overdue</span>
              </>
            )}
            {ghostMeetings.length > 0 && (
              <>
                <span className="text-[#3b3a39]">·</span>
                <span className="text-[#ffaa44] inline-flex items-center gap-1">
                  <Ghost size={11} />
                  {ghostMeetings.length} ghost
                </span>
              </>
            )}
          </p>
        </div>

        {/* View Toggle — Teams pill style */}
        <div className="flex items-center bg-[#292828] border border-[#3b3a39] rounded overflow-hidden">
          <button
            onClick={() => setViewMode("card")}
            className={`flex items-center gap-1.5 px-3 py-[6px] text-[12px] font-semibold transition-colors ${
              viewMode === "card"
                ? "bg-[#6264a7] text-white"
                : "text-[#c8c6c4] hover:bg-[#3d3d3d]"
            }`}
          >
            <LayoutGrid size={14} />
            Cards
          </button>
          <button
            onClick={() => setViewMode("table")}
            className={`flex items-center gap-1.5 px-3 py-[6px] text-[12px] font-semibold transition-colors ${
              viewMode === "table"
                ? "bg-[#6264a7] text-white"
                : "text-[#c8c6c4] hover:bg-[#3d3d3d]"
            }`}
          >
            <List size={14} />
            List
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <FilterBar filters={filters} onChange={setFilters} matchCount={filteredRooms.length} />

      {/* Card Grid View */}
      {viewMode === "card" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {filteredRooms.map((room) => {
            const meeting = getActiveMeeting(room.id);
            const status = getRoomStatus(room.id);
            const isGhost = ghostMeetings.some((g) => g.room.id === room.id);

            return (
              <button
                key={room.id}
                onClick={() => setSelectedRoomId(room.id)}
                className={`text-left bg-[#292828] border border-[#3b3a39] rounded overflow-hidden hover:bg-[#323131] hover:border-[#4f4e4d] transition-all group cursor-pointer border-l-[3px] ${STATUS_CONFIG[status].border}`}
              >
                <div className="p-4 space-y-2.5">
                  {/* Room name + status */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="text-[14px] font-semibold text-white group-hover:text-[#7b83eb] transition-colors truncate">
                        {room.name}
                      </h3>
                      <p className="text-[12px] text-[#8a8886] mt-px">
                        {room.campus} · {room.capacity} seats
                      </p>
                    </div>
                    <StatusBadge status={status} />
                  </div>

                  {/* Meeting info — who & why */}
                  {meeting ? (
                    <div className="space-y-1.5 pt-2 border-t border-[#3b3a39]">
                      <p className="text-[13px] text-white font-semibold truncate">{meeting.meetingTitle}</p>
                      <div className="flex items-center gap-2">
                        {/* Organizer avatar */}
                        <div className="w-5 h-5 rounded-full bg-[#6264a7] flex items-center justify-center text-[9px] font-semibold text-white shrink-0">
                          {meeting.organizer.split(" ").map(n => n[0]).join("")}
                        </div>
                        <span className="text-[12px] text-[#c8c6c4] truncate">{meeting.organizer}</span>
                        <span className="text-[11px] text-[#605e5c]">· {meeting.department}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] text-[#8a8886] font-mono">
                          {format(meeting.startTime, "h:mm a")} – {format(meeting.endTime, "h:mm a")}
                        </span>
                        <span className="text-[11px] text-[#605e5c]">
                          {meeting.attendees.length} ppl
                        </span>
                      </div>
                      {isGhost && (
                        <div className="flex items-center gap-1 text-[10px] text-[#ffaa44] font-semibold mt-0.5">
                          <Ghost size={10} />
                          Possible ghost meeting
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="pt-2 border-t border-[#3b3a39]">
                      <p className="text-[12px] text-[#605e5c]">No active meeting</p>
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Table View */}
      {viewMode === "table" && (
        <div className="bg-[#292828] border border-[#3b3a39] rounded overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-[13px]">
              <thead>
                <tr className="border-b border-[#3b3a39]">
                  <th className="text-left px-4 py-2.5 text-[11px] font-semibold text-[#8a8886] uppercase tracking-wide">Room</th>
                  <th className="text-left px-4 py-2.5 text-[11px] font-semibold text-[#8a8886] uppercase tracking-wide">Booked by</th>
                  <th className="text-left px-4 py-2.5 text-[11px] font-semibold text-[#8a8886] uppercase tracking-wide">Purpose</th>
                  <th className="text-left px-4 py-2.5 text-[11px] font-semibold text-[#8a8886] uppercase tracking-wide">Time</th>
                  <th className="text-left px-4 py-2.5 text-[11px] font-semibold text-[#8a8886] uppercase tracking-wide">People</th>
                  <th className="text-left px-4 py-2.5 text-[11px] font-semibold text-[#8a8886] uppercase tracking-wide">Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredRooms.map((room) => {
                  const meeting = getActiveMeeting(room.id);
                  const status = getRoomStatus(room.id);
                  const isOverdue = status === "Overdue";
                  const isGhost = ghostMeetings.some((g) => g.room.id === room.id);

                  return (
                    <tr
                      key={room.id}
                      onClick={() => setSelectedRoomId(room.id)}
                      className={`cursor-pointer transition-colors group border-b border-[#323131] last:border-b-0 ${
                        isOverdue
                          ? "bg-[#c4314b]/5 hover:bg-[#c4314b]/10"
                          : "hover:bg-[#323131]"
                      }`}
                    >
                      <td className="px-4 py-3">
                        <div className="font-semibold text-white group-hover:text-[#7b83eb] transition-colors">
                          {room.name}
                        </div>
                        <div className="text-[11px] text-[#8a8886] mt-px">
                          {room.campus} · {room.capacity} seats
                        </div>
                      </td>

                      <td className="px-4 py-3">
                        {meeting ? (
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-[#6264a7] flex items-center justify-center text-[9px] font-semibold text-white shrink-0">
                              {meeting.organizer.split(" ").map(n => n[0]).join("")}
                            </div>
                            <div className="min-w-0">
                              <div className="text-white text-[13px] font-semibold truncate">{meeting.organizer}</div>
                              <div className="text-[11px] text-[#8a8886]">{meeting.department}</div>
                            </div>
                          </div>
                        ) : (
                          <span className="text-[#605e5c]">—</span>
                        )}
                      </td>

                      <td className="px-4 py-3">
                        {meeting ? (
                          <div className="max-w-[200px]">
                            <span className="text-[#c8c6c4] truncate block">{meeting.meetingTitle}</span>
                            {isGhost && (
                              <span className="inline-flex items-center gap-1 text-[10px] text-[#ffaa44] font-semibold mt-0.5">
                                <Ghost size={10} />
                                Ghost
                              </span>
                            )}
                          </div>
                        ) : (
                          <span className="text-[#605e5c]">—</span>
                        )}
                      </td>

                      <td className="px-4 py-3 text-[#8a8886] font-mono text-[12px]">
                        {meeting ? (
                          <>{format(meeting.startTime, "h:mm a")} – {format(meeting.endTime, "h:mm a")}</>
                        ) : (
                          <span className="text-[#605e5c]">—</span>
                        )}
                      </td>

                      <td className="px-4 py-3 text-[#c8c6c4]">
                        {meeting ? meeting.attendees.length : <span className="text-[#605e5c]">—</span>}
                      </td>

                      <td className="px-4 py-3">
                        <StatusBadge status={status} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Room Detail Side Panel */}
      <RoomDetailPanel
        room={selectedRoom}
        meeting={selectedMeeting}
        onClose={() => setSelectedRoomId(null)}
      />
    </div>
  );
}
