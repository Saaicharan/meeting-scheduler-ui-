import { setHours, setMinutes, startOfToday, differenceInMinutes } from "date-fns";

// ---------------------------------------------------------------------------
// Types – modeled after Microsoft Graph calendar/event metadata
// ---------------------------------------------------------------------------

export type MeetingStatus = "Booked" | "Ending Soon" | "Overdue";
export type RoomStatus = "Available" | MeetingStatus;

export interface Room {
  id: string;
  name: string;
  campus: string;
  capacity: number;
}

export interface Attendee {
  name: string;
  email: string;
}

export interface Meeting {
  id: string;
  roomId: string;
  organizer: string;
  department: string;
  meetingTitle: string;
  startTime: Date;
  endTime: Date;
  attendees: Attendee[];
  meetingStatus: MeetingStatus;
}

// ---------------------------------------------------------------------------
// Mock data
// ---------------------------------------------------------------------------

const today = startOfToday();

export const MOCK_ROOMS: Room[] = [
  // Campus 20
  { id: "r1",  name: "Everest",          campus: "Campus 20", capacity: 40 },
  { id: "r2",  name: "Kilimanjaro",      campus: "Campus 20", capacity: 30 },
  { id: "r3",  name: "Denali",           campus: "Campus 20", capacity: 50 },
  { id: "r4",  name: "Olympus",          campus: "Campus 20", capacity: 25 },
  { id: "r5",  name: "Rainier",          campus: "Campus 20", capacity: 20 },
  { id: "r6",  name: "Fuji",             campus: "Campus 20", capacity: 35 },
  { id: "r7",  name: "Matterhorn",       campus: "Campus 20", capacity: 28 },
  // Campus 30
  { id: "r8",  name: "Kangchenjunga",    campus: "Campus 30", capacity: 60 },
  { id: "r9",  name: "Elbrus",           campus: "Campus 30", capacity: 45 },
  { id: "r10", name: "Mont Blanc",       campus: "Campus 30", capacity: 30 },
  { id: "r11", name: "K2",               campus: "Campus 30", capacity: 50 },
  { id: "r12", name: "Annapurna",        campus: "Campus 30", capacity: 35 },
  { id: "r13", name: "Makalu",           campus: "Campus 30", capacity: 25 },
];

export const MOCK_MEETINGS: Meeting[] = [
  {
    id: "m1", roomId: "r1",
    meetingTitle: "Q3 Revenue Strategy – All BU Heads",
    organizer: "Sarah Jenkins", department: "Strategy",
    startTime: setHours(today, 10), endTime: setHours(today, 12),
    attendees: [
      { name: "Sarah Jenkins",   email: "sarah.jenkins@contoso.com" },
      { name: "Mark Lee",        email: "mark.lee@contoso.com" },
      { name: "Fatima Al-Sayed", email: "fatima.alsayed@contoso.com" },
      { name: "James Morton",    email: "james.morton@contoso.com" },
      { name: "Nina Patel",      email: "nina.patel@contoso.com" },
      { name: "Carlos Rivera",   email: "carlos.rivera@contoso.com" },
      { name: "Emily Zhao",      email: "emily.zhao@contoso.com" },
      { name: "Owen Grant",      email: "owen.grant@contoso.com" },
      { name: "Li Wei",          email: "li.wei@contoso.com" },
      { name: "Anita Desai",     email: "anita.desai@contoso.com" },
      { name: "Robert Chen",     email: "robert.chen@contoso.com" },
      { name: "Meera Nair",      email: "meera.nair@contoso.com" },
    ],
    meetingStatus: "Booked",
  },
  {
    id: "m2", roomId: "r3",
    meetingTitle: "FY26 Annual Sales Kickoff",
    organizer: "Michael Chang", department: "Sales",
    startTime: setHours(today, 9), endTime: setHours(today, 13),
    attendees: [
      { name: "Michael Chang",   email: "michael.chang@contoso.com" },
      { name: "Lisa Park",       email: "lisa.park@contoso.com" },
      { name: "Kevin Wu",        email: "kevin.wu@contoso.com" },
      { name: "Rachel Adams",    email: "rachel.adams@contoso.com" },
      { name: "Daniel Kim",      email: "daniel.kim@contoso.com" },
      { name: "Sophia Nguyen",   email: "sophia.nguyen@contoso.com" },
      { name: "Brandon Cole",    email: "brandon.cole@contoso.com" },
      { name: "Megan Torres",    email: "megan.torres@contoso.com" },
      { name: "Jake O'Brien",    email: "jake.obrien@contoso.com" },
      { name: "Priya Das",       email: "priya.das@contoso.com" },
      { name: "Tom Hartley",     email: "tom.hartley@contoso.com" },
      { name: "Hana Ito",        email: "hana.ito@contoso.com" },
      { name: "Vikram Mehta",    email: "vikram.mehta@contoso.com" },
      { name: "Clara Müller",    email: "clara.muller@contoso.com" },
      { name: "Leo Fernandez",   email: "leo.fernandez@contoso.com" },
      { name: "Isla Bennett",    email: "isla.bennett@contoso.com" },
      { name: "Marco Rossi",     email: "marco.rossi@contoso.com" },
      { name: "Noor Ahmed",      email: "noor.ahmed@contoso.com" },
    ],
    meetingStatus: "Booked",
  },
  {
    id: "m3", roomId: "r8",
    meetingTitle: "Board Review – Confidential",
    organizer: "Richard Miller", department: "Executive",
    startTime: setHours(today, 8), endTime: setHours(today, 11),
    attendees: [
      { name: "Richard Miller",  email: "richard.miller@contoso.com" },
      { name: "Elena Rostova",   email: "elena.rostova@contoso.com" },
      { name: "William Chen",    email: "william.chen@contoso.com" },
      { name: "Grace Park",      email: "grace.park@contoso.com" },
      { name: "David O'Connor",  email: "david.oconnor@contoso.com" },
      { name: "Anil Kapoor",     email: "anil.kapoor@contoso.com" },
    ],
    meetingStatus: "Ending Soon",
  },
  {
    id: "m4", roomId: "r11",
    meetingTitle: "Platform Engineering All-Hands",
    organizer: "David O'Connor", department: "Engineering",
    startTime: setHours(today, 14), endTime: setHours(today, 16),
    attendees: [
      { name: "David O'Connor",  email: "david.oconnor@contoso.com" },
      { name: "Amy Lin",         email: "amy.lin@contoso.com" },
      { name: "Raj Gupta",       email: "raj.gupta@contoso.com" },
      { name: "Sam Brooks",      email: "sam.brooks@contoso.com" },
      { name: "Yuki Tanaka",     email: "yuki.tanaka@contoso.com" },
      { name: "Clara Müller",    email: "clara.muller@contoso.com" },
      { name: "Leo Fernandez",   email: "leo.fernandez@contoso.com" },
      { name: "Zara Khan",       email: "zara.khan@contoso.com" },
      { name: "Tyler Shaw",      email: "tyler.shaw@contoso.com" },
      { name: "Isla Bennett",    email: "isla.bennett@contoso.com" },
      { name: "Marco Rossi",     email: "marco.rossi@contoso.com" },
      { name: "Noor Ahmed",      email: "noor.ahmed@contoso.com" },
      { name: "Ethan Cole",      email: "ethan.cole@contoso.com" },
      { name: "Sophie Brown",    email: "sophie.brown@contoso.com" },
      { name: "Liam O'Neill",    email: "liam.oneill@contoso.com" },
      { name: "Ananya Rao",      email: "ananya.rao@contoso.com" },
      { name: "Chris Hall",      email: "chris.hall@contoso.com" },
      { name: "Diana Petrova",   email: "diana.petrova@contoso.com" },
      { name: "Ravi Patel",      email: "ravi.patel@contoso.com" },
      { name: "Deepa Mehta",     email: "deepa.mehta@contoso.com" },
      { name: "Karen White",     email: "karen.white@contoso.com" },
    ],
    meetingStatus: "Booked",
  },
  {
    id: "m5", roomId: "r5",
    meetingTitle: "Senior SDE Interview – Loop Day",
    organizer: "Priya Sharma", department: "HR",
    startTime: setHours(today, 10), endTime: setMinutes(setHours(today, 11), 30),
    attendees: [
      { name: "Priya Sharma",    email: "priya.sharma@contoso.com" },
      { name: "Alex Candidate",  email: "alex.candidate@external.com" },
      { name: "Jordan Blake",    email: "jordan.blake@contoso.com" },
      { name: "Sam Brooks",      email: "sam.brooks@contoso.com" },
    ],
    meetingStatus: "Booked",
  },
  {
    id: "m6", roomId: "r9",
    meetingTitle: "Company Town Hall – CEO Address",
    organizer: "Anil Kapoor", department: "Leadership",
    startTime: setHours(today, 7), endTime: setMinutes(setHours(today, 10), 30),
    attendees: [
      { name: "Anil Kapoor",     email: "anil.kapoor@contoso.com" },
    ],
    meetingStatus: "Overdue",
  },
  {
    id: "m7", roomId: "r10",
    meetingTitle: "UX Research Sprint – Checkout Flow",
    organizer: "Tom Hanks", department: "Design",
    startTime: setHours(today, 9), endTime: setHours(today, 15),
    attendees: [
      { name: "Tom Hanks",       email: "tom.hanks@contoso.com" },
      { name: "Ava Chen",        email: "ava.chen@contoso.com" },
      { name: "Lucas Wright",    email: "lucas.wright@contoso.com" },
      { name: "Maya Patel",      email: "maya.patel@contoso.com" },
      { name: "Oscar Diaz",      email: "oscar.diaz@contoso.com" },
      { name: "Sofia Moreno",    email: "sofia.moreno@contoso.com" },
      { name: "James Morton",    email: "james.morton@contoso.com" },
      { name: "Emily Zhao",      email: "emily.zhao@contoso.com" },
    ],
    meetingStatus: "Booked",
  },
  {
    id: "m8", roomId: "r12",
    meetingTitle: "Client Pitch – Acme Corp Partnership",
    organizer: "Alice Smith", department: "Sales",
    startTime: setHours(today, 13), endTime: setHours(today, 15),
    attendees: [
      { name: "Alice Smith",     email: "alice.smith@contoso.com" },
      { name: "Bob Jones",       email: "bob.jones@contoso.com" },
      { name: "Charlie Acme",    email: "charlie@acmecorp.com" },
      { name: "Diana Acme",      email: "diana@acmecorp.com" },
      { name: "Eve Acme",        email: "eve@acmecorp.com" },
      { name: "Michael Chang",   email: "michael.chang@contoso.com" },
      { name: "Rachel Adams",    email: "rachel.adams@contoso.com" },
    ],
    meetingStatus: "Booked",
  },
  {
    id: "m9", roomId: "r6",
    meetingTitle: "Leadership Development Program",
    organizer: "Deepa Mehta", department: "HR",
    startTime: setHours(today, 9), endTime: setHours(today, 17),
    attendees: [],
    meetingStatus: "Booked",
  },
  {
    id: "m10", roomId: "r4",
    meetingTitle: "Product Roadmap Sync – H2 Planning",
    organizer: "Ravi Patel", department: "Product",
    startTime: setHours(today, 11), endTime: setHours(today, 13),
    attendees: [
      { name: "Ravi Patel",      email: "ravi.patel@contoso.com" },
    ],
    meetingStatus: "Ending Soon",
  },
  {
    id: "m11", roomId: "r13",
    meetingTitle: "Compliance Training – Mandatory",
    organizer: "Karen White", department: "Legal",
    startTime: setHours(today, 10), endTime: setHours(today, 11),
    attendees: [],
    meetingStatus: "Booked",
  },
];

// ---------------------------------------------------------------------------
// Core helpers
// ---------------------------------------------------------------------------

/** Get the active meeting for a room */
export function getActiveMeeting(roomId: string): Meeting | undefined {
  return MOCK_MEETINGS.find((m) => m.roomId === roomId);
}

/** Get all meetings for a room */
export function getRoomMeetings(roomId: string): Meeting[] {
  return MOCK_MEETINGS.filter((m) => m.roomId === roomId);
}

/** Derive the room-level status from its active meeting */
export function getRoomStatus(roomId: string): RoomStatus {
  const meeting = getActiveMeeting(roomId);
  return meeting ? meeting.meetingStatus : "Available";
}

// ---------------------------------------------------------------------------
// Occupancy
// ---------------------------------------------------------------------------

export interface RoomOccupancy {
  attendees: number;
  capacity: number;
  rate: number; // 0–1
}

/** Current occupancy for a room based on its active meeting's attendee count */
export function getRoomOccupancy(roomId: string): RoomOccupancy {
  const room = MOCK_ROOMS.find((r) => r.id === roomId);
  if (!room) return { attendees: 0, capacity: 0, rate: 0 };

  const meeting = getActiveMeeting(roomId);
  const attendees = meeting ? meeting.attendees.length : 0;

  return {
    attendees,
    capacity: room.capacity,
    rate: room.capacity > 0 ? attendees / room.capacity : 0,
  };
}

// ---------------------------------------------------------------------------
// Utilization
// ---------------------------------------------------------------------------

const WORK_DAY_START = 8;  // 8 AM
const WORK_DAY_END   = 18; // 6 PM
const WORK_DAY_MINUTES = (WORK_DAY_END - WORK_DAY_START) * 60;

/**
 * Utilization rate for a room as a fraction of the working day (8am–6pm).
 * Sums the duration of all meetings, clamped to working hours.
 * Returns 0–1.
 */
export function getUtilizationRate(roomId: string): number {
  const meetings = getRoomMeetings(roomId);
  if (meetings.length === 0) return 0;

  const dayStart = setHours(today, WORK_DAY_START);
  const dayEnd   = setHours(today, WORK_DAY_END);

  let bookedMinutes = 0;
  for (const m of meetings) {
    const clampedStart = m.startTime < dayStart ? dayStart : m.startTime;
    const clampedEnd   = m.endTime > dayEnd ? dayEnd : m.endTime;
    const mins = differenceInMinutes(clampedEnd, clampedStart);
    if (mins > 0) bookedMinutes += mins;
  }

  return Math.min(bookedMinutes / WORK_DAY_MINUTES, 1);
}

// ---------------------------------------------------------------------------
// Ghost meeting detection
// ---------------------------------------------------------------------------

export interface GhostMeeting {
  meeting: Meeting;
  room: Room;
  reason: "no-attendees" | "low-occupancy" | "overdue";
}

/**
 * Detect "ghost" meetings – booked rooms that likely have nobody in them.
 *
 * Criteria (any one triggers):
 *  - 0 attendees on the invite
 *  - Attendee count is ≤ 1 in a room with capacity > 15 (suspiciously low for big rooms)
 *  - Meeting status is Overdue (past end time, nobody released the room)
 */
export function getGhostMeetings(): GhostMeeting[] {
  const ghosts: GhostMeeting[] = [];

  for (const meeting of MOCK_MEETINGS) {
    const room = MOCK_ROOMS.find((r) => r.id === meeting.roomId);
    if (!room) continue;

    if (meeting.attendees.length === 0) {
      ghosts.push({ meeting, room, reason: "no-attendees" });
    } else if (meeting.attendees.length <= 1 && room.capacity > 15) {
      ghosts.push({ meeting, room, reason: "low-occupancy" });
    } else if (meeting.meetingStatus === "Overdue") {
      ghosts.push({ meeting, room, reason: "overdue" });
    }
  }

  return ghosts;
}
