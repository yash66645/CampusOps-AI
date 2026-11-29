import { useMemo, useState } from "react";
import { ArrowLeft, ClipboardList, Search, X } from "lucide-react";
import {
  getPlace,
  getStaff,
  type AdminComplaint,
  type AdminWorkspaceState,
} from "@/lib/adminWorkspaceData";

type Props = {
  state: AdminWorkspaceState;
  onBack: () => void;
  onSwitchRole: () => void;
};

const statuses = [
  "Submitted",
  "Reported",
  "Under Review",
  "Assigned",
  "In Progress",
  "Resolved",
  "Closed",
];

function submittedLabel(value: string) {
  const [year, month, day] = value.split("-").map(Number);
  const submitted = new Date(year, month - 1, day);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const days = Math.round((today.getTime() - submitted.getTime()) / 86_400_000);
  if (days <= 0) return "Today";
  if (days === 1) return "Yesterday";
  return `${days} days ago`;
}

export function MyComplaintsExperience({ state, onBack, onSwitchRole }: Props) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All statuses");
  const [priorityFilter, setPriorityFilter] = useState("All priorities");
  const [sortOrder, setSortOrder] = useState("Newest first");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = state.complaints.find((complaint) => complaint.id === selectedId);

  const complaints = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return state.complaints
      .filter((complaint) => {
        const place = getPlace(complaint.placeId);
        return (
          (statusFilter === "All statuses" || complaint.status === statusFilter) &&
          (priorityFilter === "All priorities" || complaint.priority === priorityFilter) &&
          (!normalized ||
            `${complaint.id} ${complaint.category} ${complaint.description} ${place?.name ?? ""} ${place?.city ?? ""}`
              .toLowerCase()
              .includes(normalized))
        );
      })
      .sort((a, b) => {
        const dateOrder = a.reportedAt.localeCompare(b.reportedAt);
        if (sortOrder === "Oldest first") return dateOrder;
        if (sortOrder === "Priority") {
          const weights = { Urgent: 4, High: 3, Medium: 2, Low: 1 };
          return weights[b.priority ?? "Low"] - weights[a.priority ?? "Low"] || -dateOrder;
        }
        return -dateOrder;
      });
  }, [priorityFilter, query, sortOrder, state.complaints, statusFilter]);

  const openCount = state.complaints.filter(
    (complaint) => !["Resolved", "Closed"].includes(complaint.status),
  ).length;
  const resolvedCount = state.complaints.filter(
    (complaint) => complaint.status === "Resolved",
  ).length;

  return (
    <div className="campus-admin-page campus-my-complaints">
      <div className="campus-demo-workspace-actions campus-admin-actions">
        <button
          type="button"
          onClick={selected ? () => setSelectedId(null) : onBack}
          className="campus-demo-workspace-back"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {selected ? "Back to My Complaints" : "Back to Student / Faculty"}
        </button>
        <button type="button" onClick={onSwitchRole} className="campus-demo-switch-role">
          Switch role
        </button>
      </div>

      <header className="campus-admin-heading">
        <span className="campus-admin-heading-icon">
          <ClipboardList />
        </span>
        <div>
          <h2>{selected ? selected.id : "My Complaints"}</h2>
          <p>
            {selected
              ? "Complaint details and current progress."
              : "Track your submitted complaints and their progress."}
          </p>
        </div>
      </header>

      {selected ? (
        <ComplaintDetails complaint={selected} />
      ) : (
        <>
          <div className="campus-admin-metric-grid campus-my-complaint-metrics">
            <Metric label="Total complaints" value={state.complaints.length} />
            <Metric label="Open" value={openCount} />
            <Metric
              label="In progress"
              value={state.complaints.filter((item) => item.status === "In Progress").length}
            />
            <Metric label="Resolved" value={resolvedCount} />
          </div>

          <p className="campus-my-complaints-disclosure">Illustrative complaint information</p>

          <label className="campus-admin-search">
            <Search className="h-4 w-4" aria-hidden="true" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search ID, place or issue"
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                className="campus-my-complaint-search-clear"
                onClick={() => setQuery("")}
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </label>
          <div className="campus-my-complaint-filters">
            <label className="campus-admin-field">
              Status
              <select
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
              >
                <option>All statuses</option>
                {statuses.map((status) => (
                  <option key={status}>{status}</option>
                ))}
              </select>
            </label>
            <label className="campus-admin-field">
              Priority
              <select
                value={priorityFilter}
                onChange={(event) => setPriorityFilter(event.target.value)}
              >
                <option>All priorities</option>
                {["Urgent", "High", "Medium", "Low"].map((priority) => (
                  <option key={priority}>{priority}</option>
                ))}
              </select>
            </label>
            <label className="campus-admin-field">
              Sort
              <select value={sortOrder} onChange={(event) => setSortOrder(event.target.value)}>
                {["Newest first", "Oldest first", "Priority"].map((sort) => (
                  <option key={sort}>{sort}</option>
                ))}
              </select>
            </label>
          </div>
          <div className="campus-my-complaint-list" aria-live="polite">
            {complaints.length ? (
              complaints.map((complaint) => (
                <ComplaintRow
                  key={complaint.id}
                  complaint={complaint}
                  onClick={() => setSelectedId(complaint.id)}
                />
              ))
            ) : (
              <p className="campus-admin-empty">No complaints match your search and filters.</p>
            )}
          </div>
        </>
      )}
    </div>
  );
}

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <div className="campus-admin-metric">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function ComplaintRow({ complaint, onClick }: { complaint: AdminComplaint; onClick: () => void }) {
  const place = getPlace(complaint.placeId);
  return (
    <button type="button" className="campus-my-complaint-row" onClick={onClick}>
      <span className="campus-my-complaint-row-top">
        <strong>{complaint.id}</strong>
        <span className="campus-admin-status">{complaint.status}</span>
      </span>
      <span className="campus-my-complaint-title">{complaint.category}</span>
      <span className="campus-my-complaint-description">{complaint.description}</span>
      <span className="campus-my-complaint-meta">
        {place?.name ?? "Unknown place"} · {submittedLabel(complaint.reportedAt)} ·{" "}
        {complaint.priority ? `${complaint.priority} priority` : "Priority awaiting AI assessment"}
      </span>
    </button>
  );
}

function ComplaintDetails({ complaint }: { complaint: AdminComplaint }) {
  const place = getPlace(complaint.placeId);
  const staff = getStaff(complaint.assignedStaffId);
  return (
    <div className="campus-admin-detail campus-my-complaint-detail">
      <Info label="Issue" value={complaint.description} />
      <Info label="Category" value={complaint.category} />
      <Info label="Place" value={`${place?.name ?? "Unknown place"} · ${place?.city ?? ""}`} />
      <Info label="Submitted" value={submittedLabel(complaint.reportedAt)} />
      <Info label="Status" value={complaint.status} />
      <Info label="Priority" value={complaint.priority ?? "Awaiting AI assessment"} />
      {complaint.aiAssessment?.status === "completed" && (
        <>
          <Info
            label="AI recommended priority"
            value={complaint.aiAssessment.recommendedPriority ?? "Unavailable"}
          />
          <Info
            label="AI detected category"
            value={complaint.aiAssessment.detectedCategory ?? "Unavailable"}
          />
          {complaint.aiAssessment.reason && (
            <Info label="AI explanation" value={complaint.aiAssessment.reason} />
          )}
          {complaint.aiAssessment.suggestedAction && (
            <Info label="Suggested action" value={complaint.aiAssessment.suggestedAction} />
          )}
        </>
      )}
      {complaint.aiAssessment?.status === "failed" && (
        <Info
          label="AI assessment"
          value="Temporarily unavailable; facility staff may set the priority manually."
        />
      )}
      <Info label="Assigned staff" value={staff?.name ?? "Unassigned"} />
      {complaint.resolutionDetails && (
        <Info label="Resolution note" value={complaint.resolutionDetails} />
      )}
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="campus-admin-info-line">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}
