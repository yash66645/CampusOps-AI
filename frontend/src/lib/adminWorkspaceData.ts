import { CAMPUS_PLACE_DEMO_DATA } from "@/lib/demoPlaces";

export type ComplaintStatus =
  "Reported" | "Under Review" | "Assigned" | "In Progress" | "Resolved" | "Closed";
export type Priority = "Low" | "Medium" | "High" | "Urgent";
export type TaskStatus = Exclude<ComplaintStatus, "Reported" | "Under Review" | "Closed">;

export type AdminComplaint = {
  id: string;
  placeId: string;
  category: string;
  description: string;
  reportedAt: string;
  priority: Priority;
  status: ComplaintStatus;
  assignedStaffId: string | null;
  resolvedAt: string | null;
  resolutionDetails: string | null;
};

export type MaintenanceStaff = {
  id: string;
  name: string;
  employeeId: string;
  assignedLocation: string;
  availability: "Available" | "On Task" | "Off Duty";
};

export type MaintenanceTask = {
  id: string;
  complaintId: string;
  assignedStaffId: string;
  description: string;
  priority: Priority;
  status: TaskStatus;
  assignedAt: string;
  dueAt: string;
  evidence: string | null;
};

export type AdminPlaceRecord = (typeof CAMPUS_PLACE_DEMO_DATA)[number] & {
  address: string;
  cleanlinessScore: number;
  status: "Active";
  assignedManagerId: string;
};

export type AdminWorkspaceState = {
  complaints: AdminComplaint[];
  tasks: MaintenanceTask[];
};

export const ADMIN_STAFF: MaintenanceStaff[] = [
  {
    id: "staff-anil",
    name: "Anil Kumar",
    employeeId: "OPS-104",
    assignedLocation: "Noida",
    availability: "Available",
  },
  {
    id: "staff-farah",
    name: "Farah Khan",
    employeeId: "OPS-118",
    assignedLocation: "Delhi",
    availability: "Available",
  },
  {
    id: "staff-ravi",
    name: "Ravi Sharma",
    employeeId: "OPS-126",
    assignedLocation: "Jaipur",
    availability: "Available",
  },
  {
    id: "staff-priya",
    name: "Priya Nair",
    employeeId: "OPS-137",
    assignedLocation: "Bengaluru",
    availability: "Available",
  },
  {
    id: "staff-imran",
    name: "Imran Shaikh",
    employeeId: "OPS-142",
    assignedLocation: "Mumbai",
    availability: "Available",
  },
  {
    id: "staff-neha",
    name: "Neha Verma",
    employeeId: "OPS-155",
    assignedLocation: "Lucknow",
    availability: "Available",
  },
];

const seededStatuses: ComplaintStatus[] = [
  "In Progress",
  "Resolved",
  "Assigned",
  "Reported",
  "Under Review",
  "Resolved",
  "Assigned",
  "In Progress",
  "Closed",
  "Reported",
  "Resolved",
  "Under Review",
  "In Progress",
  "Assigned",
  "Resolved",
  "Reported",
  "Under Review",
  "Resolved",
  "Assigned",
  "In Progress",
  "Resolved",
  "Reported",
  "Assigned",
  "Under Review",
  "In Progress",
  "Resolved",
  "Reported",
  "Assigned",
  "Closed",
];
const priorities: Priority[] = ["Urgent", "High", "Medium", "Low", "High", "Medium"];

const placeById = new Map(CAMPUS_PLACE_DEMO_DATA.map((place) => [place.id, place]));

function statusFromPlaceHistory(status: string, fallback: ComplaintStatus): ComplaintStatus {
  if (status === "Resolved") return "Resolved";
  if (status === "In progress") return "In Progress";
  return fallback;
}

function assignedStatus(status: ComplaintStatus): TaskStatus {
  if (status === "Resolved" || status === "Closed") return "Resolved";
  if (status === "In Progress") return "In Progress";
  return "Assigned";
}

function dateDaysAgo(days: number) {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date.toISOString().slice(0, 10);
}

function dueDate(daysFromNow: number) {
  const date = new Date();
  date.setDate(date.getDate() + daysFromNow);
  return date.toISOString().slice(0, 10);
}

/** Seeds one complaint per fictional place and creates tasks for cases already in workflow. */
export function createInitialAdminWorkspaceState(): AdminWorkspaceState {
  const complaints: AdminComplaint[] = [];
  const tasks: MaintenanceTask[] = [];

  CAMPUS_PLACE_DEMO_DATA.forEach((place, placeIndex) => {
    const history = place.complaints[0];
    const status = history
      ? statusFromPlaceHistory(history.status, seededStatuses[placeIndex % seededStatuses.length])
      : seededStatuses[placeIndex % seededStatuses.length];
    const complaintId = `CMP-${String(placeIndex + 1001).padStart(4, "0")}`;
    const staff = ADMIN_STAFF[placeIndex % ADMIN_STAFF.length];
    const priority = priorities[placeIndex % priorities.length];
    const reportedAt = dateDaysAgo(((placeIndex * 3) % 24) + 1);
    const resolvedAt =
      status === "Resolved" || status === "Closed"
        ? dateDaysAgo(Math.max(0, (placeIndex * 3) % 17))
        : null;

    complaints.push({
      id: complaintId,
      placeId: place.id,
      category: place.category,
      description: history?.issue ?? "A cleanliness concern was noted at this location.",
      reportedAt,
      priority,
      status,
      assignedStaffId: status === "Reported" || status === "Under Review" ? null : staff.id,
      resolvedAt,
      resolutionDetails: resolvedAt ? "Area inspected and corrective cleaning recorded." : null,
    });

    if (status !== "Reported" && status !== "Under Review") {
      tasks.push({
        id: `TASK-${String(placeIndex + 2001).padStart(4, "0")}`,
        complaintId,
        assignedStaffId: staff.id,
        description: history?.issue ?? "Inspect and address the reported cleanliness concern.",
        priority,
        status: assignedStatus(status),
        assignedAt: dateDaysAgo(((placeIndex * 2) % 15) + 1),
        dueAt: dueDate((placeIndex % 5) - 1),
        evidence: resolvedAt ? "Completion noted in the illustrative task record." : null,
      });
    }
  });

  return { complaints, tasks };
}

export function loadAdminWorkspaceState(): AdminWorkspaceState {
  if (typeof window === "undefined") return createInitialAdminWorkspaceState();
  try {
    const saved = window.localStorage.getItem("campusops.adminWorkspace.v1");
    if (!saved) return createInitialAdminWorkspaceState();
    const parsed = JSON.parse(saved) as AdminWorkspaceState;
    if (Array.isArray(parsed.complaints) && Array.isArray(parsed.tasks)) return parsed;
  } catch {
    // Invalid or unavailable local storage falls back to the structured seed records.
  }
  return createInitialAdminWorkspaceState();
}

export function saveAdminWorkspaceState(state: AdminWorkspaceState) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem("campusops.adminWorkspace.v1", JSON.stringify(state));
  } catch {
    // The current session continues to work when browser storage is unavailable.
  }
}

export function getPlace(placeId: string) {
  return placeById.get(placeId);
}

export function getStaff(staffId: string | null | undefined) {
  return ADMIN_STAFF.find((staff) => staff.id === staffId);
}

export function getTaskForComplaint(state: AdminWorkspaceState, complaintId: string) {
  return state.tasks.find((task) => task.complaintId === complaintId);
}

export function calculateResolutionRate(complaints: AdminComplaint[]) {
  if (!complaints.length) return 0;
  const resolved = complaints.filter(
    (complaint) => complaint.status === "Resolved" || complaint.status === "Closed",
  ).length;
  return Math.round((resolved / complaints.length) * 100);
}

export function calculateAverageResolutionTime(complaints: AdminComplaint[]) {
  const durations = complaints.flatMap((complaint) => {
    if (!complaint.resolvedAt) return [];
    const start = new Date(complaint.reportedAt).getTime();
    const end = new Date(complaint.resolvedAt).getTime();
    return Number.isFinite(start) && Number.isFinite(end) && end >= start
      ? [(end - start) / 86_400_000]
      : [];
  });
  if (!durations.length) return null;
  return (
    Math.round(
      (durations.reduce((total, duration) => total + duration, 0) / durations.length) * 10,
    ) / 10
  );
}

export function calculateStaffWorkload(tasks: MaintenanceTask[]) {
  return ADMIN_STAFF.map((staff) => ({
    staff,
    taskCount: tasks.filter(
      (task) => task.assignedStaffId === staff.id && task.status !== "Resolved",
    ).length,
    availability: tasks.some(
      (task) => task.assignedStaffId === staff.id && task.status !== "Resolved",
    )
      ? ("On Task" as const)
      : staff.availability,
  }));
}

export function calculateAvailableStaff(tasks: MaintenanceTask[]) {
  return calculateStaffWorkload(tasks).filter((item) => item.availability === "Available").length;
}

export function createNextTaskId(tasks: MaintenanceTask[]) {
  const greatest = tasks.reduce((max, task) => {
    const number = Number(task.id.match(/(\d+)$/)?.[1] ?? 0);
    return Math.max(max, number);
  }, 2000);
  return `TASK-${String(greatest + 1).padStart(4, "0")}`;
}

export function updateComplaintAndLinkedTask(
  state: AdminWorkspaceState,
  complaintId: string,
  changes: Partial<Pick<AdminComplaint, "assignedStaffId" | "priority" | "status">>,
): AdminWorkspaceState {
  const complaints = state.complaints.map((complaint) => {
    if (complaint.id !== complaintId) return complaint;
    const requestedStatus = changes.status ?? complaint.status;
    const status =
      changes.assignedStaffId &&
      (requestedStatus === "Reported" || requestedStatus === "Under Review")
        ? "Assigned"
        : requestedStatus;
    const resolved = status === "Resolved" || status === "Closed";
    return {
      ...complaint,
      ...changes,
      status,
      resolvedAt: resolved ? (complaint.resolvedAt ?? new Date().toISOString().slice(0, 10)) : null,
      resolutionDetails: resolved
        ? (complaint.resolutionDetails ?? "Resolution recorded by maintenance staff.")
        : null,
    };
  });
  const tasks = state.tasks
    .map((task) => {
      if (task.complaintId !== complaintId) return task;
      const complaint = complaints.find((item) => item.id === complaintId);
      if (!complaint) return task;
      if (!complaint.assignedStaffId) return null;
      const status: TaskStatus =
        complaint.status === "Closed"
          ? "Resolved"
          : complaint.status === "Reported" || complaint.status === "Under Review"
            ? task.status
            : complaint.status;
      return {
        ...task,
        assignedStaffId: complaint.assignedStaffId ?? task.assignedStaffId,
        priority: complaint.priority,
        status,
      };
    })
    .filter((task): task is MaintenanceTask => task !== null);
  return { complaints, tasks };
}

export function updateTaskAndLinkedComplaint(
  state: AdminWorkspaceState,
  taskId: string,
  changes: Partial<Pick<MaintenanceTask, "status" | "evidence">>,
): AdminWorkspaceState {
  const tasks = state.tasks.map((task) => (task.id === taskId ? { ...task, ...changes } : task));
  const updatedTask = tasks.find((task) => task.id === taskId);
  if (!updatedTask) return state;
  const complaints = state.complaints.map((complaint) => {
    if (complaint.id !== updatedTask.complaintId) return complaint;
    const resolved = updatedTask.status === "Resolved";
    return {
      ...complaint,
      assignedStaffId: updatedTask.assignedStaffId,
      priority: updatedTask.priority,
      status: resolved ? ("Resolved" as const) : updatedTask.status,
      resolvedAt: resolved ? new Date().toISOString().slice(0, 10) : null,
      resolutionDetails: resolved
        ? (updatedTask.evidence ?? "Resolution recorded by maintenance staff.")
        : null,
    };
  });
  return { complaints, tasks };
}

export function addTaskForComplaint(
  state: AdminWorkspaceState,
  complaint: AdminComplaint,
): AdminWorkspaceState {
  if (getTaskForComplaint(state, complaint.id) || !complaint.assignedStaffId) return state;
  const task: MaintenanceTask = {
    id: createNextTaskId(state.tasks),
    complaintId: complaint.id,
    assignedStaffId: complaint.assignedStaffId,
    description: complaint.description,
    priority: complaint.priority,
    status: "Assigned",
    assignedAt: new Date().toISOString().slice(0, 10),
    dueAt: dueDate(2),
    evidence: null,
  };
  return { complaints: state.complaints, tasks: [...state.tasks, task] };
}

export const ADMIN_PLACE_RECORDS: AdminPlaceRecord[] = CAMPUS_PLACE_DEMO_DATA.map(
  (place, index) => ({
    ...place,
    address: `${place.location}, ${place.city}`,
    cleanlinessScore: place.cleanlinessRating,
    status: "Active",
    assignedManagerId: ADMIN_STAFF[index % ADMIN_STAFF.length].id,
  }),
);
