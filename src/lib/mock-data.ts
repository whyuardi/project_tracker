import {
  Room,
  Worker,
  Client,
  Activity,
  Notification,
  ProjectHealth,
  Photo,
} from "@/types";

// ─── Clients ──────────────────────────────────────────────────
export const clients: Client[] = [
  { id: "c1", name: "Sarah Chen", email: "sarah@chen.com", phone: "+1 555-0101", company: "Chen Interiors", avatar: "SC", rooms: ["101", "102"] },
  { id: "c2", name: "Michael Rivera", email: "michael@rivera.com", phone: "+1 555-0102", company: "Rivera Properties", avatar: "MR", rooms: ["103", "201"] },
  { id: "c3", name: "Elena Kowalski", email: "elena@kowalski.com", phone: "+1 555-0103", company: "Kowalski Design", avatar: "EK", rooms: ["202", "203"] },
  { id: "c4", name: "James Okonkwo", email: "james@okonkwo.com", phone: "+1 555-0104", company: "Okonkwo Holdings", avatar: "JO", rooms: ["204", "301"] },
  { id: "c5", name: "Aiko Tanaka", email: "aiko@tanaka.com", phone: "+1 555-0105", company: "Tanaka Corp", avatar: "AT", rooms: ["302", "303"] },
  { id: "c6", name: "David Park", email: "david@park.com", phone: "+1 555-0106", company: "Park Developments", avatar: "DP", rooms: ["304", "401"] },
  { id: "c7", name: "Maria Santos", email: "maria@santos.com", phone: "+1 555-0107", company: "Santos Group", avatar: "MS", rooms: ["402", "403"] },
  { id: "c8", name: "Robert Kim", email: "robert@kim.com", phone: "+1 555-0108", company: "Kim Associates", avatar: "RK", rooms: ["404", "501"] },
  { id: "c9", name: "Lisa Johnson", email: "lisa@johnson.com", phone: "+1 555-0109", company: "Johnson Homes", avatar: "LJ", rooms: ["502", "503"] },
  { id: "c10", name: "Thomas Weber", email: "thomas@weber.com", phone: "+1 555-0110", company: "Weber Architects", avatar: "TW", rooms: ["504", "601"] },
];

// ─── Workers ──────────────────────────────────────────────────
export const workers: Worker[] = [
  { id: "w1", name: "Ahmad Fauzi", role: "Lead Contractor", avatar: "AF", currentTask: "Wall framing", currentRoom: "Room 205", todayProgress: 75, availability: "busy", phone: "+1 555-1001", email: "ahmad@build.com", completedTasks: 142 },
  { id: "w2", name: "Carlos Mendez", role: "Electrician", avatar: "CM", currentTask: "Wiring installation", currentRoom: "Room 304", todayProgress: 60, availability: "busy", phone: "+1 555-1002", email: "carlos@build.com", completedTasks: 98 },
  { id: "w3", name: "Yuki Sato", role: "Interior Designer", avatar: "YS", currentTask: "Finish selection", currentRoom: "Room 102", todayProgress: 90, availability: "available", phone: "+1 555-1003", email: "yuki@build.com", completedTasks: 67 },
  { id: "w4", name: "Patrick O'Brien", role: "Plumber", avatar: "PO", currentTask: "Pipe fitting", currentRoom: "Room 401", todayProgress: 45, availability: "busy", phone: "+1 555-1004", email: "patrick@build.com", completedTasks: 115 },
  { id: "w5", name: "Nina Petrova", role: "Painter", avatar: "NP", currentTask: "Wall preparation", currentRoom: "Room 103", todayProgress: 80, availability: "available", phone: "+1 555-1005", email: "nina@build.com", completedTasks: 89 },
  { id: "w6", name: "Raj Patel", role: "Site Supervisor", avatar: "RP", currentTask: "Quality inspection", currentRoom: "Room 201", todayProgress: 55, availability: "busy", phone: "+1 555-1006", email: "raj@build.com", completedTasks: 201 },
  { id: "w7", name: "Sophie Laurent", role: "Architect", avatar: "SL", currentTask: "Plan review", currentRoom: "Room 502", todayProgress: 40, availability: "available", phone: "+1 555-1007", email: "sophie@build.com", completedTasks: 56 },
  { id: "w8", name: "David Chen", role: "General Worker", avatar: "DC", currentTask: "Material transport", currentRoom: "Room 303", todayProgress: 65, availability: "busy", phone: "+1 555-1008", email: "david.c@build.com", completedTasks: 178 },
  { id: "w9", name: "Emily Thompson", role: "Safety Inspector", avatar: "ET", currentTask: "Safety audit", currentRoom: "Room 601", todayProgress: 30, availability: "offline", phone: "+1 555-1009", email: "emily@build.com", completedTasks: 44 },
  { id: "w10", name: "Marco Rossi", role: "Tile Specialist", avatar: "MRo", currentTask: "Floor tiling", currentRoom: "Room 202", todayProgress: 85, availability: "busy", phone: "+1 555-1010", email: "marco@build.com", completedTasks: 132 },
];

// ─── Rooms (50 rooms) ─────────────────────────────────────────
const phases = ["planning", "cleaning", "construction", "electrical", "mechanical", "interior", "painting", "finishing", "inspection", "completed"] as const;

function generateTimeline(progress: number) {
  const phaseIndex = Math.floor((progress / 100) * 10);
  return phases.map((phase, i) => ({
    id: `tl-${phase}`,
    phase,
    status: (i < phaseIndex ? "completed" : i === phaseIndex ? "active" : "pending") as "completed" | "active" | "pending",
    date: i <= phaseIndex ? `2026-${String(Math.min(i + 1, 12)).padStart(2, "0")}-${String(Math.min(i * 3 + 1, 28)).padStart(2, "0")}` : "",
    person: workers[i % workers.length].name,
    notes: i < phaseIndex ? "Completed on schedule" : i === phaseIndex ? "Currently in progress" : "Pending",
  }));
}

function generateRoom(index: number): Room {
  const floor = Math.floor(index / 10) + 1;
  const roomNum = floor * 100 + (index % 10) + 1;
  const statuses = ["completed", "in-progress", "pending", "delayed"] as const;
  const weights = [0.36, 0.44, 0.14, 0.06];
  const rand = Math.random();
  let cumulative = 0;
  let statusIndex = 0;
  for (let i = 0; i < weights.length; i++) {
    cumulative += weights[i];
    if (rand < cumulative) { statusIndex = i; break; }
  }
  const status = statuses[statusIndex];
  const progress = status === "completed" ? 100 : status === "in-progress" ? Math.floor(Math.random() * 60) + 20 : status === "pending" ? Math.floor(Math.random() * 15) : Math.floor(Math.random() * 40) + 10;
  const client = clients[index % clients.length];
  const currentPhaseIdx = Math.min(Math.floor((progress / 100) * phases.length), phases.length - 1);
  const budgetTotal = Math.floor(Math.random() * 50000) + 30000;

  return {
    id: `room-${roomNum}`,
    roomNumber: String(roomNum),
    floor,
    client,
    progress,
    status,
    assignedWorkers: [workers[index % workers.length], workers[(index + 3) % workers.length]],
    lastUpdate: `2026-06-${String(Math.max(1, 30 - (index % 15))).padStart(2, "0")}`,
    description: `Room ${roomNum} - ${["Standard Suite", "Deluxe Room", "Executive Suite", "Premium Apartment", "Studio Unit"][index % 5]}`,
    estimatedFinish: `2026-${String(Math.min(7 + Math.floor(index / 15), 12)).padStart(2, "0")}-${String(Math.min(index % 28 + 1, 28)).padStart(2, "0")}`,
    currentPhase: phases[currentPhaseIdx],
    budgetUsed: Math.floor(budgetTotal * (progress / 100) * (0.9 + Math.random() * 0.2)),
    budgetTotal,
    materialUsed: Math.floor(progress * 0.95),
    materialTotal: 100,
    timeline: generateTimeline(progress),
    photos: [],
  };
}

export const rooms: Room[] = Array.from({ length: 50 }, (_, i) => generateRoom(i));

// Override to ensure exact counts: 18 completed, 22 in-progress, 10 pending
rooms.slice(0, 18).forEach(r => { r.status = "completed"; r.progress = 100; r.currentPhase = "completed"; });
rooms.slice(18, 40).forEach((r, i) => {
  r.status = "in-progress";
  r.progress = Math.floor(25 + (i / 22) * 65);
  r.currentPhase = phases[Math.min(Math.floor((r.progress / 100) * 10), 9)];
});
rooms.slice(40, 47).forEach(r => { r.status = "pending"; r.progress = Math.floor(Math.random() * 10); r.currentPhase = "planning"; });
rooms.slice(47, 50).forEach(r => { r.status = "delayed"; r.progress = Math.floor(Math.random() * 35) + 15; r.currentPhase = phases[Math.min(Math.floor((r.progress / 100) * 10), 9)]; });

// ─── Activities ───────────────────────────────────────────────
export const activities: Activity[] = [
  { id: "a1", type: "check-in", title: "Worker checked in", description: "Ahmad Fauzi checked in at Room 205", timestamp: "2026-07-01T08:15:00", user: "Ahmad Fauzi", userAvatar: "AF", room: "205" },
  { id: "a2", type: "photo", title: "Photo uploaded", description: "Progress photo uploaded for Room 102", timestamp: "2026-07-01T09:30:00", user: "Yuki Sato", userAvatar: "YS", room: "102" },
  { id: "a3", type: "inspection", title: "Inspection completed", description: "Safety inspection passed for Room 201", timestamp: "2026-07-01T10:00:00", user: "Raj Patel", userAvatar: "RP", room: "201" },
  { id: "a4", type: "delivery", title: "Material delivered", description: "Electrical supplies delivered for Floor 3", timestamp: "2026-07-01T10:45:00", user: "David Chen", userAvatar: "DC" },
  { id: "a5", type: "progress", title: "Progress updated", description: "Room 304 wiring installation at 60%", timestamp: "2026-07-01T11:20:00", user: "Carlos Mendez", userAvatar: "CM", room: "304" },
  { id: "a6", type: "message", title: "Client message", description: "Sarah Chen requested a design change for Room 101", timestamp: "2026-07-01T11:45:00", user: "Sarah Chen", userAvatar: "SC", room: "101" },
  { id: "a7", type: "alert", title: "Delay reported", description: "Room 503 behind schedule by 3 days", timestamp: "2026-07-01T12:00:00", user: "Sophie Laurent", userAvatar: "SL", room: "503" },
  { id: "a8", type: "check-in", title: "Worker checked in", description: "Nina Petrova started wall preparation at Room 103", timestamp: "2026-07-01T07:45:00", user: "Nina Petrova", userAvatar: "NP", room: "103" },
  { id: "a9", type: "progress", title: "Room completed", description: "Room 108 has been marked as completed", timestamp: "2026-06-30T16:30:00", user: "Raj Patel", userAvatar: "RP", room: "108" },
  { id: "a10", type: "inspection", title: "Quality check scheduled", description: "Final inspection scheduled for Room 202", timestamp: "2026-06-30T15:00:00", user: "Emily Thompson", userAvatar: "ET", room: "202" },
];

// ─── Notifications ────────────────────────────────────────────
export const notifications: Notification[] = [
  { id: "n1", type: "inspection", title: "Upcoming Inspection", description: "Room 202 final inspection scheduled for tomorrow", timestamp: "2026-07-01T08:00:00", read: false, priority: "high" },
  { id: "n2", type: "absence", title: "Worker Absent", description: "Emily Thompson reported sick leave today", timestamp: "2026-07-01T07:30:00", read: false, priority: "medium" },
  { id: "n3", type: "message", title: "Client Message", description: "Michael Rivera has a question about Room 201 timeline", timestamp: "2026-07-01T09:15:00", read: false, priority: "medium" },
  { id: "n4", type: "delay", title: "Room Delayed", description: "Room 503 is 3 days behind schedule", timestamp: "2026-07-01T10:00:00", read: true, priority: "high" },
  { id: "n5", type: "material", title: "Material Shortage", description: "Low stock on ceramic tiles for Floor 4", timestamp: "2026-06-30T16:00:00", read: true, priority: "urgent" },
  { id: "n6", type: "completion", title: "Room Completed", description: "Room 108 construction completed successfully", timestamp: "2026-06-30T15:30:00", read: true, priority: "low" },
  { id: "n7", type: "inspection", title: "Inspection Passed", description: "Room 201 safety inspection passed", timestamp: "2026-06-30T14:00:00", read: true, priority: "low" },
  { id: "n8", type: "material", title: "Delivery Received", description: "Electrical supplies for Floor 3 have arrived", timestamp: "2026-06-30T11:00:00", read: true, priority: "low" },
];

// ─── Project Health ───────────────────────────────────────────
export const projectHealth: ProjectHealth = {
  budgetUsed: 2_340_000,
  budgetTotal: 4_500_000,
  timelineAdherence: 87,
  riskLevel: "medium",
  currentStage: "Active Construction",
  overallScore: 82,
  completionRate: 36,
};

// ─── Chart Data ───────────────────────────────────────────────
export const weeklyProgressData = [
  { name: "Week 1", completed: 2, inProgress: 8, target: 5 },
  { name: "Week 2", completed: 5, inProgress: 12, target: 10 },
  { name: "Week 3", completed: 7, inProgress: 15, target: 15 },
  { name: "Week 4", completed: 10, inProgress: 18, target: 20 },
  { name: "Week 5", completed: 13, inProgress: 20, target: 25 },
  { name: "Week 6", completed: 15, inProgress: 22, target: 30 },
  { name: "Week 7", completed: 17, inProgress: 22, target: 35 },
  { name: "Week 8", completed: 18, inProgress: 22, target: 40 },
];

export const roomCompletionData = [
  { name: "Completed", value: 18, fill: "#16A34A" },
  { name: "In Progress", value: 22, fill: "#F59E0B" },
  { name: "Pending", value: 7, fill: "#94A3B8" },
  { name: "Delayed", value: 3, fill: "#EF4444" },
];

export const constructionStatusData = [
  { name: "Planning", rooms: 7 },
  { name: "Cleaning", rooms: 3 },
  { name: "Construction", rooms: 5 },
  { name: "Electrical", rooms: 4 },
  { name: "Mechanical", rooms: 2 },
  { name: "Interior", rooms: 4 },
  { name: "Painting", rooms: 3 },
  { name: "Finishing", rooms: 2 },
  { name: "Inspection", rooms: 2 },
  { name: "Completed", rooms: 18 },
];

export const monthlyProgressData = [
  { name: "Jan", value: 0 },
  { name: "Feb", value: 3 },
  { name: "Mar", value: 7 },
  { name: "Apr", value: 10 },
  { name: "May", value: 14 },
  { name: "Jun", value: 18 },
];

// ─── Photos ───────────────────────────────────────────────────
export const photos: Photo[] = [
  { id: "p1", url: "", category: "before", room: "101", uploadedBy: "Ahmad Fauzi", uploadedAt: "2026-01-15", caption: "Room 101 - Before construction" },
  { id: "p2", url: "", category: "progress", room: "101", uploadedBy: "Ahmad Fauzi", uploadedAt: "2026-04-20", caption: "Room 101 - Framing complete" },
  { id: "p3", url: "", category: "after", room: "101", uploadedBy: "Yuki Sato", uploadedAt: "2026-06-10", caption: "Room 101 - Final result" },
  { id: "p4", url: "", category: "before", room: "102", uploadedBy: "Nina Petrova", uploadedAt: "2026-02-01", caption: "Room 102 - Initial state" },
  { id: "p5", url: "", category: "progress", room: "102", uploadedBy: "Carlos Mendez", uploadedAt: "2026-05-15", caption: "Room 102 - Electrical work" },
  { id: "p6", url: "", category: "progress", room: "201", uploadedBy: "Raj Patel", uploadedAt: "2026-04-10", caption: "Room 201 - Plumbing installation" },
  { id: "p7", url: "", category: "before", room: "301", uploadedBy: "David Chen", uploadedAt: "2026-03-01", caption: "Room 301 - Before demolition" },
  { id: "p8", url: "", category: "progress", room: "301", uploadedBy: "Marco Rossi", uploadedAt: "2026-05-25", caption: "Room 301 - Tiling in progress" },
  { id: "p9", url: "", category: "after", room: "105", uploadedBy: "Sophie Laurent", uploadedAt: "2026-06-15", caption: "Room 105 - Completed interior" },
  { id: "p10", url: "", category: "progress", room: "402", uploadedBy: "Patrick O'Brien", uploadedAt: "2026-06-01", caption: "Room 402 - Painting started" },
  { id: "p11", url: "", category: "before", room: "503", uploadedBy: "Emily Thompson", uploadedAt: "2026-04-05", caption: "Room 503 - Pre-construction" },
  { id: "p12", url: "", category: "progress", room: "204", uploadedBy: "Ahmad Fauzi", uploadedAt: "2026-06-20", caption: "Room 204 - Interior finishing" },
];
