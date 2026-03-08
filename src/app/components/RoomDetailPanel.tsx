import React from "react";
import { format, differenceInMinutes } from "date-fns";
import { Clock, Users, Calendar, ExternalLink, CheckCircle2, Ghost, X } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "./ui/sheet";
import { getRoomOccupancy, getGhostMeetings, type Room, type Meeting, type RoomStatus } from "../mockData";

const STATUS_STYLE: Record<RoomStatus, { dot: string; bg: string; text: string }> = {
  Available:     { dot: "bg-[#92c353]", bg: "bg-[#92c353]/10", text: "text-[#92c353]" },
  Booked:        { dot: "bg-[#6264a7]", bg: "bg-[#6264a7]/10", text: "text-[#7b83eb]" },
  "Ending Soon": { dot: "bg-[#ffaa44]", bg: "bg-[#ffaa44]/10", text: "text-[#ffaa44]" },
  Overdue:       { dot: "bg-[#c4314b]", bg: "bg-[#c4314b]/10", text: "text-[#c4314b]" },
};

const STATUS_LABEL: Record<RoomStatus, string> = {
  Available: "Available",
  Booked: "In use",
  "Ending Soon": "Ending soon",
  Overdue: "Overdue",
};

interface RoomDetailPanelProps {
  room: Room | null;
  meeting: Meeting | undefined;
  onClose: () => void;
}

export function RoomDetailPanel({ room, meeting, onClose }: RoomDetailPanelProps) {
  const status: RoomStatus = meeting?.meetingStatus ?? "Available";
  const style = STATUS_STYLE[status];

  const durationMinutes = meeting ? differenceInMinutes(meeting.endTime, meeting.startTime) : 0;
  const durationHours = Math.floor(durationMinutes / 60);
  const durationMins = durationMinutes % 60;
  const durationLabel = durationMins > 0 ? `${durationHours}h ${durationMins}m` : `${durationHours}h`;

  const occupancy = room ? getRoomOccupancy(room.id) : null;
  const ghosts = getGhostMeetings();
  const isGhost = room ? ghosts.some((g) => g.room.id === room.id) : false;
  const ghostReason = isGhost ? ghosts.find((g) => g.room.id === room?.id)?.reason : null;

  return (
    <Sheet open={!!room} onOpenChange={(open) => { if (!open) onClose(); }}>
      <SheetContent
        side="right"
        className="!w-[400px] !max-w-[90vw] bg-[#1b1b1b] border-l border-[#3b3a39] p-0 text-white overflow-y-auto"
        style={{ fontFamily: '"Segoe UI", -apple-system, BlinkMacSystemFont, system-ui, sans-serif' }}
      >
        {room && (
          <>
            {/* Panel header */}
            <SheetHeader className="p-4 pb-3 border-b border-[#3b3a39] bg-[#292828]">
              <div className="flex items-start justify-between pr-6">
                <div>
                  <SheetTitle className="text-[16px] font-semibold text-white">{room.name}</SheetTitle>
                  <SheetDescription className="text-[12px] text-[#8a8886] mt-0.5">
                    {room.campus} · {room.capacity} seats
                  </SheetDescription>
                </div>
                <span className={`inline-flex items-center gap-1.5 px-2 py-[3px] rounded text-[11px] font-semibold ${style.bg} ${style.text}`}>
                  <span className={`w-[6px] h-[6px] rounded-full ${style.dot}`} />
                  {STATUS_LABEL[status]}
                </span>
              </div>

              {/* Occupancy */}
              {occupancy && meeting && (
                <div className="mt-3 space-y-1">
                  <div className="flex items-center justify-between text-[11px] font-semibold">
                    <span className="text-[#8a8886]">Occupancy</span>
                    <span className="text-[#c8c6c4]">{occupancy.attendees}/{occupancy.capacity}</span>
                  </div>
                  <div className="h-[4px] rounded-full bg-[#3b3a39] overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        occupancy.rate > 0.8 ? "bg-[#c4314b]" : occupancy.rate > 0.5 ? "bg-[#ffaa44]" : "bg-[#6264a7]"
                      }`}
                      style={{ width: `${Math.max(Math.round(occupancy.rate * 100), 2)}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Ghost warning */}
              {isGhost && (
                <div className="mt-3 flex items-start gap-2 bg-[#ffaa44]/10 border border-[#ffaa44]/25 rounded px-3 py-2">
                  <Ghost size={14} className="text-[#ffaa44] shrink-0 mt-px" />
                  <div>
                    <p className="text-[12px] font-semibold text-[#ffaa44]">Possible ghost meeting</p>
                    <p className="text-[11px] text-[#c8c6c4] mt-0.5">
                      {ghostReason === "no-attendees"
                        ? "No attendees on the invite — room may be empty."
                        : ghostReason === "low-occupancy"
                        ? "Very few attendees for a room this size."
                        : "This meeting has run past its end time."}
                    </p>
                  </div>
                </div>
              )}
            </SheetHeader>

            <div className="p-4 space-y-5">
              {meeting ? (
                <>
                  {/* Who booked & why */}
                  <div className="space-y-4">
                    {/* Meeting title */}
                    <div>
                      <p className="text-[11px] font-semibold text-[#8a8886] uppercase tracking-wide mb-1">Meeting</p>
                      <h3 className="text-[15px] font-semibold text-white leading-snug">{meeting.meetingTitle}</h3>
                    </div>

                    {/* Organizer card */}
                    <div className="bg-[#292828] border border-[#3b3a39] rounded p-3">
                      <p className="text-[11px] font-semibold text-[#8a8886] uppercase tracking-wide mb-2">Booked by</p>
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-[#6264a7] flex items-center justify-center text-[11px] font-semibold text-white shrink-0">
                          {meeting.organizer.split(" ").map(n => n[0]).join("")}
                        </div>
                        <div>
                          <div className="text-[14px] font-semibold text-white">{meeting.organizer}</div>
                          <div className="text-[12px] text-[#8a8886]">{meeting.department}</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Details grid */}
                  <div className="grid grid-cols-2 gap-3">
                    <InfoCell label="Start" value={format(meeting.startTime, "h:mm a")} icon={<Calendar size={13} />} />
                    <InfoCell label="End" value={format(meeting.endTime, "h:mm a")} icon={<Calendar size={13} />} />
                    <InfoCell label="Duration" value={durationLabel} icon={<Clock size={13} />} />
                    <InfoCell label="Headcount" value={`${meeting.attendees.length}`} icon={<Users size={13} />} />
                  </div>

                  {/* Attendees */}
                  {meeting.attendees.length > 0 && (
                    <div>
                      <p className="text-[11px] font-semibold text-[#8a8886] uppercase tracking-wide mb-2">
                        Attendees ({meeting.attendees.length})
                      </p>
                      <div className="space-y-0.5 max-h-52 overflow-y-auto">
                        {meeting.attendees.map((a) => (
                          <div key={a.email} className="flex items-center gap-2.5 px-2 py-1.5 rounded hover:bg-[#292828] transition-colors">
                            <div className="w-6 h-6 rounded-full bg-[#3d3d3d] flex items-center justify-center text-[9px] font-semibold text-[#c8c6c4] shrink-0">
                              {a.name.charAt(0)}
                            </div>
                            <div className="min-w-0 flex-1">
                              <span className="text-[13px] text-white block truncate">{a.name}</span>
                            </div>
                            {a.email.includes("@external") || !a.email.includes("@contoso") ? (
                              <span className="text-[9px] font-semibold text-[#ffaa44] bg-[#ffaa44]/10 px-1.5 py-px rounded uppercase">Ext</span>
                            ) : null}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* View in Outlook */}
                  <a
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    className="flex items-center justify-center gap-2 w-full px-4 py-2 rounded bg-[#6264a7] hover:bg-[#7b83eb] text-white text-[13px] font-semibold transition-colors"
                  >
                    <ExternalLink size={14} />
                    View in Outlook
                  </a>
                </>
              ) : (
                <div className="flex flex-col items-center justify-center py-14">
                  <div className="w-12 h-12 rounded-full bg-[#92c353]/15 flex items-center justify-center mb-3">
                    <CheckCircle2 size={24} className="text-[#92c353]" />
                  </div>
                  <h3 className="text-[15px] font-semibold text-white mb-1">Room available</h3>
                  <p className="text-[13px] text-[#8a8886] text-center">No active meetings right now.</p>
                </div>
              )}
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}

function InfoCell({ label, value, icon }: { label: string; value: string; icon: React.ReactNode }) {
  return (
    <div className="bg-[#292828] border border-[#3b3a39] rounded p-3">
      <div className="flex items-center gap-1.5 text-[#8a8886] mb-1">
        {icon}
        <span className="text-[11px] font-semibold uppercase tracking-wide">{label}</span>
      </div>
      <div className="text-[14px] font-semibold text-white">{value}</div>
    </div>
  );
}
