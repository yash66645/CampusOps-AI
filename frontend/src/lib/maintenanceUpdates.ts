import {
  getPlace,
  getStaff,
  type AdminWorkspaceState,
  type MaintenanceTask,
  type TaskStatus,
} from "@/lib/adminWorkspaceData";

export type MaintenanceUpdateStatus = "Scheduled" | "Under Review" | "In Progress" | "Completed";

export type MaintenanceUpdateEvent = { id: string; label: string; date: string };

export type MaintenanceUpdate = {
  id: string;
  placeId: string;
  placeName: string;
  placeCategory: string;
  title: string;
  category: string;
  description: string;
  status: MaintenanceUpdateStatus;
  progressPercent: number;
  assignedTeam: string;
  assignedStaffId?: string;
  createdAt: string;
  lastUpdatedAt: string;
  scheduledAt?: string;
  completedAt?: string;
  relatedComplaintId?: string;
  timeline: MaintenanceUpdateEvent[];
};

function dayOffset(offset: number) {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function event(id: string, label: string, offset: number): MaintenanceUpdateEvent {
  return { id, label, date: dayOffset(offset) };
}

/** Fictional starter records for the maintenance activity feed. */
export const INITIAL_MAINTENANCE_UPDATES: MaintenanceUpdate[] = [
  {
    id: "MAINT-2026-001",
    placeId: "civicsquare-washrooms-delhi",
    placeName: "CivicSquare Public Washrooms",
    placeCategory: "Public Washrooms",
    title: "Washroom Deep Cleaning",
    category: "Washroom Cleaning",
    description: "Deep cleaning of the public washroom is currently underway.",
    status: "In Progress",
    progressPercent: 60,
    assignedTeam: "Cleaning Team A",
    assignedStaffId: "staff-farah",
    createdAt: dayOffset(-2),
    lastUpdatedAt: dayOffset(0),
    relatedComplaintId: "CMP-2026-001",
    timeline: [
      event("maint-001-created", "Maintenance activity created", -2),
      event("maint-001-assigned", "Cleaning Team A assigned", -2),
      event("maint-001-started", "Deep cleaning started", -2),
      event("maint-001-progress", "Progress updated to 60%", 0),
    ],
  },
  {
    id: "MAINT-2026-002",
    placeId: "cityview-multiplex-noida",
    placeName: "CityView Multiplex",
    placeCategory: "Cinema Halls",
    title: "Dustbin Replacement",
    category: "Waste Management",
    description: "Damaged and overflowing dustbins are being replaced.",
    status: "Scheduled",
    progressPercent: 0,
    assignedTeam: "Maintenance Team B",
    createdAt: dayOffset(0),
    lastUpdatedAt: dayOffset(0),
    scheduledAt: dayOffset(1),
    relatedComplaintId: "CMP-2026-002",
    timeline: [
      event("maint-002-created", "Maintenance activity created", 0),
      event("maint-002-scheduled", "Maintenance Team B scheduled for tomorrow", 0),
    ],
  },
  {
    id: "MAINT-2026-003",
    placeId: "student-common-area",
    placeName: "Student Common Area",
    placeCategory: "Other Public Places",
    title: "Common Area Cleaning",
    category: "General Cleaning",
    description: "The common seating area has been cleaned and inspected.",
    status: "Completed",
    progressPercent: 100,
    assignedTeam: "Cleaning Team C",
    assignedStaffId: "staff-priya",
    createdAt: dayOffset(-2),
    lastUpdatedAt: dayOffset(-1),
    completedAt: dayOffset(-1),
    relatedComplaintId: "CMP-2026-003",
    timeline: [
      event("maint-003-created", "Maintenance activity created", -2),
      event("maint-003-assigned", "Cleaning Team C assigned", -2),
      event("maint-003-started", "Common area cleaning started", -2),
      event("maint-003-completed", "Work completed and area inspected", -1),
    ],
  },
  {
    id: "MAINT-2026-004",
    placeId: "urbanstay-hotel-pune",
    placeName: "UrbanStay Hotel",
    placeCategory: "Hotels",
    title: "Water Leakage Inspection",
    category: "Plumbing",
    description: "A maintenance team is inspecting a reported water leakage issue.",
    status: "Under Review",
    progressPercent: 0,
    assignedTeam: "Plumbing Team A",
    createdAt: dayOffset(0),
    lastUpdatedAt: dayOffset(0),
    timeline: [
      event("maint-004-created", "Maintenance activity created", 0),
      event("maint-004-review", "Plumbing inspection requested", 0),
    ],
  },
];

function taskDisplay(task: MaintenanceTask) {
  const status: MaintenanceUpdateStatus =
    task.status === "Resolved"
      ? "Completed"
      : task.status === "In Progress"
        ? "In Progress"
        : "Scheduled";
  const progressPercent =
    task.progressPercent ??
    (task.status === "Resolved" ? 100 : task.status === "In Progress" ? 60 : 0);
  return { status, progressPercent, staff: getStaff(task.assignedStaffId) };
}

function linkedTimeline(
  base: MaintenanceUpdate,
  task: MaintenanceTask,
  status: MaintenanceUpdateStatus,
) {
  const timeline = [...(task.activityTimeline ?? base.timeline)];
  const lastUpdatedAt = task.lastUpdatedAt ?? base.lastUpdatedAt;
  if (status === "Completed") {
    if (!timeline.some((item) => item.label.toLowerCase().includes("completed"))) {
      timeline.push({ id: `${task.id}-completed`, label: "Work completed", date: lastUpdatedAt });
    }
  } else if (status === "In Progress") {
    if (!timeline.some((item) => item.label.toLowerCase().includes("started"))) {
      timeline.push({ id: `${task.id}-started`, label: "Work started", date: lastUpdatedAt });
    }
  } else {
    if (!timeline.some((item) => item.label.toLowerCase().includes("assigned"))) {
      timeline.push({ id: `${task.id}-assigned`, label: "Team assigned", date: lastUpdatedAt });
    }
  }
  return timeline.filter((item) => {
    const label = item.label.toLowerCase();
    if (status !== "Completed" && label.includes("completed")) return false;
    if (status === "Scheduled" && (label.includes("started") || label.includes("progress updated")))
      return false;
    return true;
  });
}

function fromTask(task: MaintenanceTask, state: AdminWorkspaceState): MaintenanceUpdate | null {
  const complaint = state.complaints.find((item) => item.id === task.complaintId);
  if (!complaint) return null;
  const place = getPlace(complaint.placeId);
  if (!place) return null;
  const display = taskDisplay(task);
  const base: MaintenanceUpdate = {
    id: `TASK-${task.id}`,
    placeId: place.id,
    placeName: place.name,
    placeCategory: place.category,
    title: complaint.category,
    category: complaint.category,
    description: task.description,
    status: display.status,
    progressPercent: display.progressPercent,
    assignedTeam: display.staff?.name ?? "Assigned maintenance staff",
    assignedStaffId: task.assignedStaffId,
    createdAt: task.assignedAt,
    lastUpdatedAt: task.lastUpdatedAt ?? task.assignedAt,
    relatedComplaintId: complaint.id,
    timeline: [
      { id: `${task.id}-created`, label: "Maintenance activity created", date: task.assignedAt },
      { id: `${task.id}-assigned`, label: "Team assigned", date: task.assignedAt },
    ],
  };
  return { ...base, timeline: linkedTimeline(base, task, display.status) };
}

export function getMaintenanceUpdates(state: AdminWorkspaceState): MaintenanceUpdate[] {
  const initialIds = new Set(INITIAL_MAINTENANCE_UPDATES.map((item) => item.relatedComplaintId));
  const taskByComplaint = new Map(state.tasks.map((task) => [task.complaintId, task]));
  const initial = INITIAL_MAINTENANCE_UPDATES.map((update) => {
    const place = getPlace(update.placeId);
    const task = update.relatedComplaintId
      ? taskByComplaint.get(update.relatedComplaintId)
      : undefined;
    if (!task) {
      return {
        ...update,
        placeName: place?.name ?? update.placeName,
        placeCategory: place?.category ?? update.placeCategory,
      };
    }
    const display = taskDisplay(task);
    return {
      ...update,
      placeName: place?.name ?? update.placeName,
      placeCategory: place?.category ?? update.placeCategory,
      status: display.status,
      progressPercent: display.progressPercent,
      assignedTeam: display.staff?.name ?? update.assignedTeam,
      assignedStaffId: task.assignedStaffId,
      lastUpdatedAt: task.lastUpdatedAt ?? update.lastUpdatedAt,
      completedAt:
        display.status === "Completed"
          ? (task.lastUpdatedAt ?? update.completedAt ?? update.lastUpdatedAt)
          : undefined,
      timeline: linkedTimeline(update, task, display.status),
    };
  });
  const additional = state.tasks
    .filter((task) => !initialIds.has(task.complaintId))
    .map((task) => fromTask(task, state))
    .filter((item): item is MaintenanceUpdate => item !== null);
  return [...initial, ...additional];
}

export function taskStatusToUpdateStatus(status: TaskStatus): MaintenanceUpdateStatus {
  if (status === "Resolved") return "Completed";
  if (status === "In Progress") return "In Progress";
  return "Scheduled";
}
