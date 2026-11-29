import { useMemo, useState } from "react";
import {
  Activity,
  ArrowLeft,
  BarChart3,
  Building2,
  ClipboardList,
  LogOut,
  Search,
  Users,
} from "lucide-react";
import {
  ADMIN_PLACE_RECORDS,
  ADMIN_STAFF,
  calculateAverageResolutionTime,
  calculateAvailableStaff,
  calculateResolutionRate,
  calculateStaffWorkload,
  createNextTaskId,
  getPlace,
  getStaff,
  getTaskForComplaint,
  type AdminComplaint,
  type AdminWorkspaceState,
  type ComplaintStatus,
  type Priority,
  updateComplaintAndLinkedTask,
} from "@/lib/adminWorkspaceData";

export type AdminScreenId =
  | "admin-overview"
  | "complaints-management"
  | "place-management"
  | "maintenance-assignments"
  | "analytics";
type Props = {
  screen: AdminScreenId;
  state: AdminWorkspaceState;
  onChange: (state: AdminWorkspaceState) => void;
  onBack: () => void;
  onSwitchRole: () => void;
};

const statuses: ComplaintStatus[] = [
  "Submitted",
  "Reported",
  "Under Review",
  "Assigned",
  "In Progress",
  "Resolved",
  "Closed",
];
const priorities: Priority[] = ["Low", "Medium", "High", "Urgent"];
const headings: Record<AdminScreenId, string> = {
  "admin-overview": "Dashboard Overview",
  "complaints-management": "Complaints Management",
  "place-management": "Place Management",
  "maintenance-assignments": "Maintenance Assignments",
  analytics: "Analytics",
};

export function AdminWorkspaceExperience({ screen, state, onChange, onBack, onSwitchRole }: Props) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All statuses");
  const [priorityFilter, setPriorityFilter] = useState("All priorities");
  const [cityFilter, setCityFilter] = useState("All cities");
  const [categoryFilter, setCategoryFilter] = useState("All categories");
  const [staffFilter, setStaffFilter] = useState("All staff");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [notice, setNotice] = useState("");

  const normalizedQuery = query.trim().toLowerCase();
  const filteredComplaints = useMemo(
    () =>
      state.complaints.filter((complaint) => {
        const place = getPlace(complaint.placeId);
        return (
          (statusFilter === "All statuses" || complaint.status === statusFilter) &&
          (priorityFilter === "All priorities" || complaint.priority === priorityFilter) &&
          (!normalizedQuery ||
            `${complaint.id} ${place?.name ?? ""} ${place?.city ?? ""} ${complaint.category} ${complaint.description}`
              .toLowerCase()
              .includes(normalizedQuery))
        );
      }),
    [normalizedQuery, priorityFilter, state.complaints, statusFilter],
  );

  const filteredPlaces = useMemo(
    () =>
      ADMIN_PLACE_RECORDS.filter(
        (place) =>
          (cityFilter === "All cities" || place.city === cityFilter) &&
          (categoryFilter === "All categories" || place.category === categoryFilter) &&
          (!normalizedQuery ||
            `${place.name} ${place.city} ${place.category} ${place.location}`
              .toLowerCase()
              .includes(normalizedQuery)),
      ),
    [categoryFilter, cityFilter, normalizedQuery],
  );

  const filteredTasks = useMemo(
    () =>
      state.tasks.filter((task) => {
        const complaint = state.complaints.find((item) => item.id === task.complaintId);
        const place = complaint ? getPlace(complaint.placeId) : undefined;
        return (
          (statusFilter === "All statuses" || task.status === statusFilter) &&
          (priorityFilter === "All priorities" || task.priority === priorityFilter) &&
          (staffFilter === "All staff" || task.assignedStaffId === staffFilter) &&
          (!normalizedQuery ||
            `${task.id} ${task.description} ${place?.name ?? ""} ${getStaff(task.assignedStaffId)?.name ?? ""}`
              .toLowerCase()
              .includes(normalizedQuery))
        );
      }),
    [normalizedQuery, priorityFilter, staffFilter, state.complaints, state.tasks, statusFilter],
  );

  const updateComplaint = (
    complaint: AdminComplaint,
    changes: Partial<Pick<AdminComplaint, "assignedStaffId" | "priority" | "status">>,
  ) => {
    const next = updateComplaintAndLinkedTask(state, complaint.id, changes);
    const updated = next.complaints.find((item) => item.id === complaint.id);
    if (updated?.assignedStaffId && !getTaskForComplaint(state, complaint.id)) {
      const taskId = createNextTaskId(next.tasks);
      next.tasks.push({
        id: taskId,
        complaintId: updated.id,
        assignedStaffId: updated.assignedStaffId,
        description: updated.description,
        priority: updated.priority ?? "Medium",
        status: "Assigned",
        assignedAt: new Date().toISOString().slice(0, 10),
        dueAt: new Date(Date.now() + 2 * 86_400_000).toISOString().slice(0, 10),
        evidence: null,
        progressPercent: 0,
        lastUpdatedAt: new Date().toISOString().slice(0, 10),
        activityTimeline: [
          {
            id: `created-${updated.id}`,
            label: "Maintenance activity created",
            date: updated.reportedAt,
          },
          {
            id: `assigned-${updated.id}`,
            label: "Team assigned",
            date: new Date().toISOString().slice(0, 10),
          },
        ],
      });
    }
    onChange(next);
  };

  const metricCards = [
    ["Managed locations", ADMIN_PLACE_RECORDS.length],
    ["Reported complaints", state.complaints.length],
    [
      "Open complaints",
      state.complaints.filter((item) => !["Resolved", "Closed"].includes(item.status)).length,
    ],
    [
      "Resolved complaints",
      state.complaints.filter((item) => ["Resolved", "Closed"].includes(item.status)).length,
    ],
    ["Pending tasks", state.tasks.filter((task) => task.status !== "Resolved").length],
    ["Available staff", calculateAvailableStaff(state.tasks)],
    [
      "Average cleanliness",
      ADMIN_PLACE_RECORDS.length
        ? `${(ADMIN_PLACE_RECORDS.reduce((sum, place) => sum + place.cleanlinessRating, 0) / ADMIN_PLACE_RECORDS.length).toFixed(1)} / 5`
        : "—",
    ],
  ] as const;

  const complaintsByCategory = Object.entries(
    state.complaints.reduce<Record<string, number>>((result, complaint) => {
      result[complaint.category] = (result[complaint.category] ?? 0) + 1;
      return result;
    }, {}),
  ).sort((a, b) => b[1] - a[1]);
  const complaintsByStatus = statuses.map((status) => ({
    status,
    count: state.complaints.filter((complaint) => complaint.status === status).length,
  }));
  const complaintsByCity = ADMIN_PLACE_RECORDS.map((place) => ({
    city: place.city,
    count: state.complaints.filter((complaint) => complaint.placeId === place.id).length,
  }))
    .reduce<Array<{ city: string; count: number }>>((rows, row) => {
      const existing = rows.find((item) => item.city === row.city);
      if (existing) existing.count += row.count;
      else rows.push({ ...row });
      return rows;
    }, [])
    .sort((a, b) => b.count - a.count);
  const workload = calculateStaffWorkload(state.tasks);
  const averageResolutionDays = calculateAverageResolutionTime(state.complaints);
  const selectedComplaint = state.complaints.find((complaint) => complaint.id === selectedId);
  const selectedPlace = ADMIN_PLACE_RECORDS.find((place) => place.id === selectedId);
  const selectedTask = state.tasks.find((task) => task.id === selectedId);

  return (
    <div className="campus-admin-page">
      <div className="campus-demo-workspace-actions campus-admin-actions">
        <button
          type="button"
          onClick={selectedId ? () => setSelectedId(null) : onBack}
          className="campus-demo-workspace-back"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {selectedId ? `Back to ${headings[screen]}` : "Back to Administration"}
        </button>
        <button type="button" onClick={onSwitchRole} className="campus-demo-switch-role">
          <LogOut className="h-4 w-4" aria-hidden="true" />
          Switch role
        </button>
      </div>
      <header className="campus-admin-heading">
        <span className="campus-admin-heading-icon">
          {screen === "place-management" ? (
            <Building2 />
          ) : screen === "maintenance-assignments" ? (
            <Users />
          ) : screen === "analytics" ? (
            <Activity />
          ) : (
            <ClipboardList />
          )}
        </span>
        <div>
          <h2>
            {selectedComplaint
              ? selectedComplaint.id
              : (selectedPlace?.name ?? selectedTask?.id ?? headings[screen])}
          </h2>
          <p>
            {screen === "analytics"
              ? "Calculated from the current local records."
              : "Illustrative workspace records · stored in this browser only."}
          </p>
        </div>
      </header>

      {screen === "admin-overview" && !selectedId && (
        <>
          <div className="campus-admin-metric-grid">
            {metricCards.map(([label, value]) => (
              <div className="campus-admin-metric" key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
          <Section title="Recent complaints">
            {state.complaints
              .slice()
              .sort((a, b) => b.reportedAt.localeCompare(a.reportedAt))
              .slice(0, 5)
              .map((complaint) => (
                <ComplaintRow
                  key={complaint.id}
                  complaint={complaint}
                  onOpen={() => {
                    setSelectedId(complaint.id);
                  }}
                />
              ))}
          </Section>
          <Section title="Priority breakdown">
            {priorities.map((priority) => (
              <BarRow
                key={priority}
                label={priority}
                value={state.complaints.filter((item) => item.priority === priority).length}
                max={state.complaints.length}
              />
            ))}
          </Section>
          <Section title="Complaint status">
            {complaintsByStatus.map(({ status, count }) => (
              <BarRow key={status} label={status} value={count} max={state.complaints.length} />
            ))}
          </Section>
          <Section title="Location performance">
            {ADMIN_PLACE_RECORDS.slice(0, 8).map((place) => (
              <div className="campus-admin-list-row" key={place.id}>
                <div>
                  <strong>{place.name}</strong>
                  <span>
                    {place.city} ·{" "}
                    {state.complaints.filter((item) => item.placeId === place.id).length} complaints
                  </span>
                </div>
                <b className="campus-admin-score">★ {place.cleanlinessRating.toFixed(1)}</b>
              </div>
            ))}
          </Section>
        </>
      )}
      {screen === "admin-overview" && selectedComplaint && (
        <ComplaintDetails
          complaint={selectedComplaint}
          state={state}
          onUpdate={(changes) => updateComplaint(selectedComplaint, changes)}
        />
      )}

      {screen === "complaints-management" && !selectedComplaint && (
        <>
          <SearchAndFilters
            query={query}
            setQuery={setQuery}
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            priorityFilter={priorityFilter}
            setPriorityFilter={setPriorityFilter}
          />
          <p className="campus-admin-results-count">{filteredComplaints.length} complaints</p>
          <div className="campus-admin-record-list">
            {filteredComplaints.map((complaint) => (
              <ComplaintRow
                key={complaint.id}
                complaint={complaint}
                onOpen={() => setSelectedId(complaint.id)}
              />
            ))}
          </div>
        </>
      )}
      {screen === "complaints-management" && selectedComplaint && (
        <ComplaintDetails
          complaint={selectedComplaint}
          state={state}
          onUpdate={(changes) => updateComplaint(selectedComplaint, changes)}
        />
      )}

      {screen === "place-management" && !selectedPlace && (
        <>
          <div className="campus-admin-filter-stack">
            <SearchBox
              query={query}
              setQuery={setQuery}
              placeholder="Search place, city or category"
            />
            <select value={cityFilter} onChange={(event) => setCityFilter(event.target.value)}>
              <option>All cities</option>
              {[...new Set(ADMIN_PLACE_RECORDS.map((place) => place.city))].sort().map((city) => (
                <option key={city}>{city}</option>
              ))}
            </select>
            <select
              value={categoryFilter}
              onChange={(event) => setCategoryFilter(event.target.value)}
            >
              <option>All categories</option>
              {[...new Set(ADMIN_PLACE_RECORDS.map((place) => place.category))]
                .sort()
                .map((category) => (
                  <option key={category}>{category}</option>
                ))}
            </select>
          </div>
          <p className="campus-admin-results-count">{filteredPlaces.length} places</p>
          <div className="campus-admin-record-list">
            {filteredPlaces.map((place) => (
              <button
                type="button"
                className="campus-admin-record"
                key={place.id}
                onClick={() => setSelectedId(place.id)}
              >
                <span className="campus-admin-record-top">
                  <b>{place.name}</b>
                  <span>{place.category}</span>
                </span>
                <span>
                  {place.location}, {place.city}
                </span>
                <span className="campus-admin-record-bottom">
                  <span>
                    ★ {place.cleanlinessRating.toFixed(1)} ·{" "}
                    {state.complaints.filter((item) => item.placeId === place.id).length} associated
                    complaints
                  </span>
                  <StatusBadge status="Active" />
                </span>
              </button>
            ))}
          </div>
        </>
      )}
      {screen === "place-management" && selectedPlace && (
        <PlaceDetails place={selectedPlace} state={state} />
      )}

      {screen === "maintenance-assignments" && !selectedTask && (
        <>
          <div className="campus-admin-filter-stack">
            <SearchBox
              query={query}
              setQuery={setQuery}
              placeholder="Search tasks, staff or places"
            />
            <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
              <option>All statuses</option>
              {["Assigned", "In Progress", "Resolved"].map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
            <select value={staffFilter} onChange={(event) => setStaffFilter(event.target.value)}>
              <option>All staff</option>
              {ADMIN_STAFF.map((staff) => (
                <option key={staff.id} value={staff.id}>
                  {staff.name}
                </option>
              ))}
            </select>
          </div>
          <Section title="Staff workload">
            {workload.map(({ staff, taskCount }) => (
              <BarRow
                key={staff.id}
                label={`${staff.name} · ${staff.assignedLocation}`}
                value={taskCount}
                max={Math.max(...workload.map((item) => item.taskCount), 1)}
              />
            ))}
          </Section>
          <div className="campus-admin-record-list">
            {filteredTasks.map((task) => {
              const complaint = state.complaints.find((item) => item.id === task.complaintId)!;
              const place = getPlace(complaint.placeId);
              return (
                <button
                  type="button"
                  className="campus-admin-record"
                  key={task.id}
                  onClick={() => setSelectedId(task.id)}
                >
                  <span className="campus-admin-record-top">
                    <b>
                      {task.id} · {place?.name}
                    </b>
                    <PriorityBadge priority={task.priority} />
                  </span>
                  <span>
                    {getStaff(task.assignedStaffId)?.name} · Due {task.dueAt}
                  </span>
                  <span className="campus-admin-record-bottom">
                    <span>{task.description}</span>
                    <StatusBadge status={task.status} />
                  </span>
                </button>
              );
            })}
          </div>
        </>
      )}
      {screen === "maintenance-assignments" && selectedTask && (
        <TaskDetails
          task={selectedTask}
          state={state}
          onUpdate={(changes) => {
            const complaints = state.complaints.find(
              (item) => item.id === selectedTask.complaintId,
            );
            if (complaints)
              updateComplaint(complaints, {
                assignedStaffId: changes.assignedStaffId,
                priority: changes.priority,
                status: changes.status,
              });
          }}
        />
      )}

      {screen === "analytics" && !selectedId && (
        <>
          <div className="campus-admin-analytics-summary">
            <strong>{calculateResolutionRate(state.complaints)}%</strong>
            <span>Resolution rate</span>
            <strong>
              {averageResolutionDays === null ? "—" : `${averageResolutionDays} days`}
            </strong>
            <span>Average resolution time</span>
          </div>
          <Section title="Complaints by category">
            {complaintsByCategory.map(([label, value]) => (
              <BarRow key={label} label={label} value={value} max={state.complaints.length} />
            ))}
          </Section>
          <Section title="Complaints by status">
            {complaintsByStatus.map(({ status, count }) => (
              <BarRow key={status} label={status} value={count} max={state.complaints.length} />
            ))}
          </Section>
          <Section title="Complaints by city">
            {complaintsByCity.map(({ city, count }) => (
              <BarRow key={city} label={city} value={count} max={state.complaints.length} />
            ))}
          </Section>
          <Section title="Maintenance workload">
            {workload.map(({ staff, taskCount }) => (
              <BarRow
                key={staff.id}
                label={staff.name}
                value={taskCount}
                max={Math.max(...workload.map((item) => item.taskCount), 1)}
              />
            ))}
          </Section>
        </>
      )}
      {notice && (
        <p className="campus-admin-notice" role="status">
          {notice}
        </p>
      )}
      <p className="campus-admin-disclosure">
        Local illustrative data only. Changes are saved in this browser, not shared with other
        users.
      </p>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="campus-admin-section">
      <h3>{title}</h3>
      <div>{children}</div>
    </section>
  );
}
function SearchBox({
  query,
  setQuery,
  placeholder,
}: {
  query: string;
  setQuery: (value: string) => void;
  placeholder: string;
}) {
  return (
    <label className="campus-admin-search">
      <Search className="h-4 w-4" aria-hidden="true" />
      <span className="sr-only">{placeholder}</span>
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder={placeholder}
      />
    </label>
  );
}
function SearchAndFilters(props: {
  query: string;
  setQuery: (value: string) => void;
  statusFilter: string;
  setStatusFilter: (value: string) => void;
  priorityFilter: string;
  setPriorityFilter: (value: string) => void;
}) {
  return (
    <div className="campus-admin-filter-stack">
      <SearchBox
        query={props.query}
        setQuery={props.setQuery}
        placeholder="Search complaints, places or cities"
      />
      <select
        value={props.statusFilter}
        onChange={(event) => props.setStatusFilter(event.target.value)}
      >
        <option>All statuses</option>
        {statuses.map((status) => (
          <option key={status}>{status}</option>
        ))}
      </select>
      <select
        value={props.priorityFilter}
        onChange={(event) => props.setPriorityFilter(event.target.value)}
      >
        <option>All priorities</option>
        {priorities.map((priority) => (
          <option key={priority}>{priority}</option>
        ))}
      </select>
    </div>
  );
}
function ComplaintRow({ complaint, onOpen }: { complaint: AdminComplaint; onOpen: () => void }) {
  const place = getPlace(complaint.placeId);
  return (
    <button type="button" className="campus-admin-record" onClick={onOpen}>
      <span className="campus-admin-record-top">
        <b>
          {complaint.id} · {place?.name}
        </b>
        <PriorityBadge priority={complaint.priority} />
      </span>
      <span>
        {place?.city} · {complaint.category} · {complaint.reportedAt}
      </span>
      <span className="campus-admin-record-bottom">
        <span>{complaint.description}</span>
        <StatusBadge status={complaint.status} />
      </span>
    </button>
  );
}
function StatusBadge({ status }: { status: string }) {
  return <span className="campus-admin-status">{status}</span>;
}
function PriorityBadge({ priority }: { priority: Priority | null }) {
  return (
    <span
      className={`campus-admin-priority ${priority ? `is-${priority.toLowerCase()}` : "is-pending"}`}
    >
      {priority ?? "Awaiting assessment"}
    </span>
  );
}
function BarRow({ label, value, max }: { label: string; value: number; max: number }) {
  return (
    <div className="campus-admin-bar-row">
      <div>
        <span>{label}</span>
        <b>{value}</b>
      </div>
      <span className="campus-admin-bar">
        <i style={{ width: `${max ? Math.max((value / max) * 100, value ? 5 : 0) : 0}%` }} />
      </span>
    </div>
  );
}

function ComplaintDetails({
  complaint,
  state,
  onUpdate,
}: {
  complaint: AdminComplaint;
  state: AdminWorkspaceState;
  onUpdate: (
    changes: Partial<Pick<AdminComplaint, "assignedStaffId" | "priority" | "status">>,
  ) => void;
}) {
  const place = getPlace(complaint.placeId);
  const task = getTaskForComplaint(state, complaint.id);
  return (
    <div className="campus-admin-detail">
      <InfoLine label="Place" value={`${place?.name ?? "Unknown place"} · ${place?.city ?? ""}`} />
      <InfoLine label="Category" value={complaint.category} />
      <InfoLine label="Description" value={complaint.description} />
      <InfoLine label="Reported" value={complaint.reportedAt} />
      {complaint.title && <InfoLine label="Title" value={complaint.title} />}
      {complaint.aiAssessment?.status === "completed" && (
        <>
          <InfoLine
            label="Original AI priority recommendation"
            value={complaint.aiAssessment.recommendedPriority ?? "Unavailable"}
          />
          <InfoLine
            label="AI detected category"
            value={complaint.aiAssessment.detectedCategory ?? "Unavailable"}
          />
          {complaint.aiAssessment.reason && (
            <InfoLine label="AI explanation" value={complaint.aiAssessment.reason} />
          )}
          {complaint.aiAssessment.suggestedAction && (
            <InfoLine label="Suggested action" value={complaint.aiAssessment.suggestedAction} />
          )}
        </>
      )}
      {complaint.aiAssessment?.status === "failed" && (
        <InfoLine
          label="AI assessment"
          value="Unavailable; the current priority can be set manually."
        />
      )}
      {complaint.resolutionDetails && (
        <InfoLine label="Resolution" value={complaint.resolutionDetails} />
      )}
      <label>
        Priority
        <select
          value={complaint.priority ?? ""}
          onChange={(event) =>
            onUpdate({ priority: (event.target.value || null) as Priority | null })
          }
        >
          {!complaint.priority && (
            <option value="" disabled>
              Awaiting AI assessment
            </option>
          )}
          {priorities.map((priority) => (
            <option key={priority}>{priority}</option>
          ))}
        </select>
      </label>
      <label>
        Status
        <select
          value={complaint.status}
          onChange={(event) => onUpdate({ status: event.target.value as ComplaintStatus })}
        >
          {statuses.map((status) => (
            <option key={status}>{status}</option>
          ))}
        </select>
      </label>
      <label>
        Assigned staff
        <select
          value={complaint.assignedStaffId ?? ""}
          onChange={(event) => onUpdate({ assignedStaffId: event.target.value || null })}
        >
          <option value="">Unassigned</option>
          {ADMIN_STAFF.map((staff) => (
            <option key={staff.id} value={staff.id}>
              {staff.name} · {staff.assignedLocation}
            </option>
          ))}
        </select>
      </label>
      {task && <InfoLine label="Linked task" value={`${task.id} · ${task.status}`} />}
    </div>
  );
}
function TaskDetails({
  task,
  state,
  onUpdate,
}: {
  task: AdminWorkspaceState["tasks"][number];
  state: AdminWorkspaceState;
  onUpdate: (
    changes: Partial<{ assignedStaffId: string; priority: Priority; status: ComplaintStatus }>,
  ) => void;
}) {
  const complaint = state.complaints.find((item) => item.id === task.complaintId);
  const place = complaint ? getPlace(complaint.placeId) : undefined;
  return (
    <div className="campus-admin-detail">
      <InfoLine label="Complaint" value={task.complaintId} />
      <InfoLine label="Place" value={`${place?.name ?? "Unknown place"} · ${place?.city ?? ""}`} />
      <InfoLine label="Task" value={task.description} />
      <InfoLine label="Assigned" value={task.assignedAt} />
      <InfoLine label="Due" value={task.dueAt} />
      <label>
        Staff member
        <select
          value={task.assignedStaffId}
          onChange={(event) => onUpdate({ assignedStaffId: event.target.value })}
        >
          {ADMIN_STAFF.map((staff) => (
            <option key={staff.id} value={staff.id}>
              {staff.name}
            </option>
          ))}
        </select>
      </label>
      <label>
        Priority
        <select
          value={task.priority}
          onChange={(event) => onUpdate({ priority: event.target.value as Priority })}
        >
          {priorities.map((priority) => (
            <option key={priority}>{priority}</option>
          ))}
        </select>
      </label>
      <label>
        Task status
        <select
          value={task.status}
          onChange={(event) => onUpdate({ status: event.target.value as ComplaintStatus })}
        >
          {["Assigned", "In Progress", "Resolved"].map((status) => (
            <option key={status}>{status}</option>
          ))}
        </select>
      </label>
      <InfoLine
        label="Completion evidence"
        value={task.evidence ?? "No completion evidence recorded."}
      />
    </div>
  );
}
function PlaceDetails({
  place,
  state,
}: {
  place: (typeof ADMIN_PLACE_RECORDS)[number];
  state: AdminWorkspaceState;
}) {
  const complaints = state.complaints.filter((item) => item.placeId === place.id);
  return (
    <div className="campus-admin-detail">
      <InfoLine label="Category" value={place.category} />
      <InfoLine label="City and area" value={place.address} />
      <InfoLine label="Description" value={place.description} />
      <InfoLine
        label="Cleanliness score"
        value={`${place.cleanlinessScore.toFixed(1)} / 5 · illustrative dataset score`}
      />
      <InfoLine label="Operational status" value={place.status} />
      <InfoLine
        label="Assigned manager"
        value={getStaff(place.assignedManagerId)?.name ?? "Unassigned"}
      />
      <InfoLine label="Associated complaints" value={String(complaints.length)} />
      {complaints.map((item) => (
        <InfoLine key={item.id} label={item.id} value={`${item.status} · ${item.description}`} />
      ))}
    </div>
  );
}
function InfoLine({ label, value }: { label: string; value: string }) {
  return (
    <div className="campus-admin-info-line">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}
