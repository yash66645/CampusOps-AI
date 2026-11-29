import { CAMPUS_PLACE_DEMO_DATA } from "@/lib/demoPlaces";

export type ComplaintStatus =
  | "Submitted"
  | "Reported"
  | "Under Review"
  | "Assigned"
  | "In Progress"
  | "Resolved"
  | "Closed";
export type Priority = "Low" | "Medium" | "High" | "Urgent";
export type TaskStatus = Exclude<
  ComplaintStatus,
  "Submitted" | "Reported" | "Under Review" | "Closed"
>;

export type AdminComplaint = {
  id: string;
  placeId: string;
  category: string;
  description: string;
  title?: string;
  supportingInfo?: string;
  reportedAt: string;
  priority: Priority | null;
  status: ComplaintStatus;
  assignedStaffId: string | null;
  resolvedAt: string | null;
  resolutionDetails: string | null;
  aiAssessment?: ComplaintAiAssessment;
  priorityOverridden?: boolean;
};

export type ComplaintAiAssessment = {
  status: "pending" | "completed" | "failed";
  recommendedPriority: Exclude<Priority, "Urgent"> | null;
  confidence: number | null;
  reason: string | null;
  suggestedAction: string | null;
  detectedCategory: string | null;
  analyzedAt: string | null;
};

export type ComplaintAiResult = {
  priority: "HIGH" | "MEDIUM" | "LOW";
  confidence: number;
  reason: string;
  suggestedAction: string;
  category: string;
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
  progressPercent?: number;
  lastUpdatedAt?: string;
  activityTimeline?: Array<{ id: string; label: string; date: string }>;
};

export type SubmittedReview = {
  id: string;
  placeId: string;
  placeName: string;
  overallRating: number;
  categoryRatings: Partial<
    Record<
      | "Cleanliness"
      | "Washroom Hygiene"
      | "Waste Management"
      | "Maintenance"
      | "Overall Experience",
      number
    >
  >;
  text: string;
  visitDate: string;
  visitType: "First visit" | "Regular visitor" | "Occasional visitor" | "";
  submittedAt: string;
  genuineExperienceConfirmed: true;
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
  reviews: SubmittedReview[];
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

const placeById = new Map(CAMPUS_PLACE_DEMO_DATA.map((place) => [place.id, place]));

function assignedStatus(status: ComplaintStatus): TaskStatus {
  if (status === "Resolved" || status === "Closed") return "Resolved";
  if (status === "In Progress") return "In Progress";
  return "Assigned";
}

function dateDaysAgo(days: number) {
  const date = new Date();
  date.setDate(date.getDate() - days);
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

function dueDate(daysFromNow: number) {
  const date = new Date();
  date.setDate(date.getDate() + daysFromNow);
  return date.toISOString().slice(0, 10);
}

function progressForTaskStatus(status: TaskStatus) {
  if (status === "Resolved") return 100;
  if (status === "In Progress") return 60;
  return 0;
}

/** Seeds three fictional complaints and linked tasks for assigned cases. */
export function createInitialAdminWorkspaceState(): AdminWorkspaceState {
  const complaints: AdminComplaint[] = [
    {
      id: "CMP-2026-001",
      placeId: "civicsquare-washrooms-delhi",
      category: "Washroom Cleanliness",
      description: "The washroom needs cleaning and the dustbin is full.",
      reportedAt: dateDaysAgo(2),
      priority: "High",
      status: "In Progress",
      assignedStaffId: "staff-farah",
      resolvedAt: null,
      resolutionDetails: null,
    },
    {
      id: "CMP-2026-002",
      placeId: "cityview-multiplex-noida",
      category: "Waste Management",
      description: "The dustbin near the main entrance is overflowing.",
      reportedAt: dateDaysAgo(0),
      priority: "Medium",
      status: "Submitted",
      assignedStaffId: null,
      resolvedAt: null,
      resolutionDetails: null,
    },
    {
      id: "CMP-2026-003",
      placeId: "student-common-area",
      category: "General Cleanliness",
      description: "Litter has been left in the common seating area.",
      reportedAt: dateDaysAgo(5),
      priority: "Low",
      status: "Resolved",
      assignedStaffId: "staff-priya",
      resolvedAt: dateDaysAgo(1),
      resolutionDetails: "The area was cleaned and the waste was removed.",
    },
  ];

  const tasks: MaintenanceTask[] = complaints
    .filter((complaint) => complaint.assignedStaffId)
    .map((complaint, index) => ({
      id: `TASK-2026-${String(index + 1).padStart(3, "0")}`,
      complaintId: complaint.id,
      assignedStaffId: complaint.assignedStaffId!,
      description: complaint.description,
      priority: complaint.priority ?? "Medium",
      status: assignedStatus(complaint.status),
      assignedAt: dateDaysAgo(complaint.status === "Resolved" ? 5 : 2),
      dueAt: dueDate(complaint.status === "Resolved" ? -1 : 1),
      evidence: complaint.resolutionDetails,
      progressPercent: progressForTaskStatus(assignedStatus(complaint.status)),
      lastUpdatedAt:
        complaint.status === "Resolved" ? (complaint.resolvedAt ?? dateDaysAgo(0)) : dateDaysAgo(0),
      activityTimeline: [
        {
          id: `created-${complaint.id}`,
          label: "Maintenance activity created",
          date: complaint.reportedAt,
        },
        {
          id: `assigned-${complaint.id}`,
          label: "Team assigned",
          date: dateDaysAgo(complaint.status === "Resolved" ? 5 : 2),
        },
        { id: `started-${complaint.id}`, label: "Work started", date: dateDaysAgo(2) },
        complaint.status === "Resolved"
          ? {
              id: `completed-${complaint.id}`,
              label: "Work completed",
              date: complaint.resolvedAt ?? dateDaysAgo(0),
            }
          : {
              id: `progress-${complaint.id}`,
              label: "Progress updated to 60%",
              date: dateDaysAgo(0),
            },
      ],
    }));

  return { complaints, tasks, reviews: [] };
}

export function loadAdminWorkspaceState(): AdminWorkspaceState {
  if (typeof window === "undefined") return createInitialAdminWorkspaceState();
  try {
    const currentVersion = window.localStorage.getItem("campusops.adminWorkspace.v2");
    const saved = currentVersion ?? window.localStorage.getItem("campusops.adminWorkspace.v1");
    if (!saved) return createInitialAdminWorkspaceState();
    const parsed = JSON.parse(saved) as AdminWorkspaceState;
    if (Array.isArray(parsed.complaints) && Array.isArray(parsed.tasks)) {
      const initial = createInitialAdminWorkspaceState();
      const legacySeedIds = new Set(
        Array.from({ length: 29 }, (_, index) => `CMP-${String(index + 1001).padStart(4, "0")}`),
      );
      const initialIds = new Set(initial.complaints.map((item) => item.id));
      const preservedComplaints = parsed.complaints.filter(
        (item) => !legacySeedIds.has(item.id) && !initialIds.has(item.id),
      );
      const retainedComplaints = [...initial.complaints, ...preservedComplaints];
      const retainedIds = new Set(retainedComplaints.map((item) => item.id));
      const retainedTasks = parsed.tasks.filter(
        (task) => !legacySeedIds.has(task.complaintId) && retainedIds.has(task.complaintId),
      );
      const initialTaskIds = new Set(initial.tasks.map((task) => task.id));
      if (currentVersion) {
        const currentSeedIds = new Set(initial.complaints.map((item) => item.id));
        const savedSeedComplaints = parsed.complaints.filter((item) => currentSeedIds.has(item.id));
        const savedSeedTasks = retainedTasks.filter((task) => currentSeedIds.has(task.complaintId));
        const mergedComplaints = [
          ...initial.complaints.filter(
            (item) => !savedSeedComplaints.some((savedItem) => savedItem.id === item.id),
          ),
          ...preservedComplaints,
          ...savedSeedComplaints,
        ];
        const mergedIds = new Set(mergedComplaints.map((item) => item.id));
        return {
          reviews: Array.isArray(parsed.reviews) ? parsed.reviews : [],
          complaints: mergedComplaints,
          tasks: [
            ...initial.tasks.filter(
              (task) => !savedSeedTasks.some((savedTask) => savedTask.id === task.id),
            ),
            ...retainedTasks.filter((task) => mergedIds.has(task.complaintId)),
          ],
        };
      }
      return {
        reviews: Array.isArray(parsed.reviews) ? parsed.reviews : [],
        complaints: retainedComplaints,
        tasks: [...initial.tasks, ...retainedTasks.filter((task) => !initialTaskIds.has(task.id))],
      };
    }
  } catch {
    // Invalid or unavailable local storage falls back to the structured seed records.
  }
  return createInitialAdminWorkspaceState();
}

export function saveAdminWorkspaceState(state: AdminWorkspaceState) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem("campusops.adminWorkspace.v2", JSON.stringify(state));
  } catch {
    // The current session continues to work when browser storage is unavailable.
  }
}

export function createComplaintId(complaints: AdminComplaint[]) {
  const nextSequence =
    complaints.reduce((max, complaint) => {
      const match = complaint.id.match(/^CMP-2026-(\d+)$/);
      return Math.max(max, match ? Number(match[1]) : 0);
    }, 0) + 1;
  return `CMP-2026-${String(nextSequence).padStart(3, "0")}`;
}

export function createSubmittedComplaint(
  state: AdminWorkspaceState,
  input: Pick<AdminComplaint, "placeId" | "category" | "description"> &
    Partial<Pick<AdminComplaint, "title" | "supportingInfo">>,
): AdminWorkspaceState {
  const complaint: AdminComplaint = {
    ...input,
    id: createComplaintId(state.complaints),
    reportedAt: dateDaysAgo(0),
    priority: null,
    status: "Submitted",
    assignedStaffId: null,
    resolvedAt: null,
    resolutionDetails: null,
    aiAssessment: {
      status: "pending",
      recommendedPriority: null,
      confidence: null,
      reason: null,
      suggestedAction: null,
      detectedCategory: null,
      analyzedAt: null,
    },
  };
  return { ...state, complaints: [complaint, ...state.complaints] };
}

export function updateComplaintAiAssessment(
  state: AdminWorkspaceState,
  complaintId: string,
  result: ComplaintAiResult | null,
  status: "pending" | "failed" = "failed",
): AdminWorkspaceState {
  const complaints = state.complaints.map((complaint) => {
    if (complaint.id !== complaintId) return complaint;
    if (!result) {
      return {
        ...complaint,
        aiAssessment: {
          ...(complaint.aiAssessment ?? {
            recommendedPriority: null,
            confidence: null,
            reason: null,
            suggestedAction: null,
            detectedCategory: null,
            analyzedAt: null,
          }),
          status,
        },
      };
    }
    const priority = result.priority[0] + result.priority.slice(1).toLowerCase();
    return {
      ...complaint,
      priority: complaint.priorityOverridden
        ? complaint.priority
        : (priority as Exclude<Priority, "Urgent">),
      aiAssessment: {
        status: "completed" as const,
        recommendedPriority: priority as Exclude<Priority, "Urgent">,
        confidence: result.confidence,
        reason: result.reason,
        suggestedAction: result.suggestedAction,
        detectedCategory: result.category,
        analyzedAt: new Date().toISOString(),
      },
    };
  });
  return { ...state, complaints };
}

export function markComplaintAiAnalysisPending(
  state: AdminWorkspaceState,
  complaintId: string,
): AdminWorkspaceState {
  return {
    ...state,
    complaints: state.complaints.map((complaint) =>
      complaint.id === complaintId && complaint.aiAssessment
        ? { ...complaint, aiAssessment: { ...complaint.aiAssessment, status: "pending" } }
        : complaint,
    ),
  };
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
  const currentSeries = tasks.reduce((max, task) => {
    const number = Number(task.id.match(/^TASK-2026-(\d+)$/)?.[1] ?? 0);
    return Math.max(max, number);
  }, 0);
  if (currentSeries) return `TASK-2026-${String(currentSeries + 1).padStart(3, "0")}`;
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
      changes.assignedStaffId && ["Submitted", "Reported", "Under Review"].includes(requestedStatus)
        ? "Assigned"
        : requestedStatus;
    const resolved = status === "Resolved" || status === "Closed";
    return {
      ...complaint,
      ...changes,
      priorityOverridden: changes.priority !== undefined ? true : complaint.priorityOverridden,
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
          : complaint.status === "Submitted" ||
              complaint.status === "Reported" ||
              complaint.status === "Under Review"
            ? task.status
            : complaint.status;
      return {
        ...task,
        assignedStaffId: complaint.assignedStaffId ?? task.assignedStaffId,
        priority: complaint.priority ?? task.priority,
        status,
        progressPercent: progressForTaskStatus(status),
        lastUpdatedAt: dateDaysAgo(0),
        activityTimeline: [
          ...(task.activityTimeline ?? []),
          ...(changes.assignedStaffId && changes.assignedStaffId !== task.assignedStaffId
            ? [
                {
                  id: `reassigned-${Date.now()}`,
                  label: "Team assignment updated",
                  date: dateDaysAgo(0),
                },
              ]
            : []),
          ...(changes.status && changes.status !== task.status
            ? [
                {
                  id: `status-${Date.now()}`,
                  label:
                    changes.status === "Resolved"
                      ? "Work completed"
                      : changes.status === "In Progress"
                        ? "Work started"
                        : "Task status updated",
                  date: dateDaysAgo(0),
                },
              ]
            : []),
        ],
      };
    })
    .filter((task): task is MaintenanceTask => task !== null);
  return { ...state, complaints, tasks };
}

export function updateTaskAndLinkedComplaint(
  state: AdminWorkspaceState,
  taskId: string,
  changes: Partial<Pick<MaintenanceTask, "status" | "evidence">>,
): AdminWorkspaceState {
  const tasks = state.tasks.map((task) => {
    if (task.id !== taskId) return task;
    const updated = { ...task, ...changes };
    const status = changes.status ?? task.status;
    const eventLabel =
      changes.status && changes.status !== task.status
        ? status === "Resolved"
          ? "Work completed"
          : status === "In Progress"
            ? "Work started"
            : "Task scheduled"
        : null;
    return {
      ...updated,
      progressPercent: progressForTaskStatus(status),
      lastUpdatedAt: dateDaysAgo(0),
      activityTimeline: eventLabel
        ? [
            ...(task.activityTimeline ?? []),
            { id: `task-event-${Date.now()}`, label: eventLabel, date: dateDaysAgo(0) },
          ]
        : task.activityTimeline,
    };
  });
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
  return { ...state, complaints, tasks };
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
    priority: complaint.priority ?? "Medium",
    status: "Assigned",
    assignedAt: new Date().toISOString().slice(0, 10),
    dueAt: dueDate(2),
    evidence: null,
    progressPercent: 0,
    lastUpdatedAt: dateDaysAgo(0),
    activityTimeline: [
      {
        id: `created-${complaint.id}`,
        label: "Maintenance activity created",
        date: complaint.reportedAt,
      },
      { id: `assigned-${complaint.id}`, label: "Team assigned", date: dateDaysAgo(0) },
    ],
  };
  return { ...state, tasks: [...state.tasks, task] };
}

export function addSubmittedReview(
  state: AdminWorkspaceState,
  review: SubmittedReview,
): AdminWorkspaceState {
  return { ...state, reviews: [review, ...state.reviews] };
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
