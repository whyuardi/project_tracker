export type RoomStatus = "completed" | "in-progress" | "pending" | "delayed";
export type WorkerAvailability = "available" | "busy" | "offline" | "on-leave";
export type RiskLevel = "low" | "medium" | "high" | "critical";
export type Priority = "low" | "medium" | "high" | "urgent";
export type ConstructionPhase =
  | "planning"
  | "cleaning"
  | "construction"
  | "electrical"
  | "mechanical"
  | "interior"
  | "painting"
  | "finishing"
  | "inspection"
  | "completed";

export interface Room {
  id: string;
  roomNumber: string;
  floor: number;
  client: Client;
  progress: number;
  status: RoomStatus;
  assignedWorkers: Worker[];
  lastUpdate: string;
  description: string;
  estimatedFinish: string;
  currentPhase: ConstructionPhase;
  budgetUsed: number;
  budgetTotal: number;
  materialUsed: number;
  materialTotal: number;
  timeline: TimelineEvent[];
  photos: Photo[];
}

export interface Worker {
  id: string;
  name: string;
  role: string;
  avatar: string;
  currentTask: string;
  currentRoom: string;
  todayProgress: number;
  availability: WorkerAvailability;
  phone: string;
  email: string;
  completedTasks: number;
}

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  avatar: string;
  rooms: string[];
}

export interface Activity {
  id: string;
  type: "check-in" | "photo" | "inspection" | "delivery" | "progress" | "message" | "alert";
  title: string;
  description: string;
  timestamp: string;
  user: string;
  userAvatar: string;
  room?: string;
}

export interface Photo {
  id: string;
  url: string;
  category: "before" | "progress" | "after";
  room: string;
  uploadedBy: string;
  uploadedAt: string;
  caption: string;
}

export interface TimelineEvent {
  id: string;
  phase: ConstructionPhase;
  status: "completed" | "active" | "pending";
  date: string;
  person: string;
  notes: string;
}

export interface Notification {
  id: string;
  type: "inspection" | "absence" | "message" | "delay" | "material" | "completion";
  title: string;
  description: string;
  timestamp: string;
  read: boolean;
  priority: Priority;
}

export interface ProjectHealth {
  budgetUsed: number;
  budgetTotal: number;
  timelineAdherence: number;
  riskLevel: RiskLevel;
  currentStage: string;
  overallScore: number;
  completionRate: number;
}

export interface ChartDataPoint {
  name: string;
  value: number;
  [key: string]: string | number;
}

export interface NavItem {
  label: string;
  href: string;
  icon: string;
  badge?: number;
}
