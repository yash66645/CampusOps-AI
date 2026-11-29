import { useMemo, useState } from "react";
import { ArrowLeft, CalendarDays, MapPin, Search, Wrench } from "lucide-react";
import type { AdminWorkspaceState } from "@/lib/adminWorkspaceData";
import {
  getMaintenanceUpdates,
  type MaintenanceUpdate,
  type MaintenanceUpdateStatus,
} from "@/lib/maintenanceUpdates";

type Props = {
  state: AdminWorkspaceState;
  onBack: () => void;
  onSwitchRole: () => void;
};

const statuses: MaintenanceUpdateStatus[] = [
  "Scheduled",
  "Under Review",
  "In Progress",
  "Completed",
];

function dateLabel(value: string) {
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const days = Math.round((date.getTime() - today.getTime()) / 86_400_000);
  if (days === 0) return "Today";
  if (days === 1) return "Tomorrow";
  if (days === -1) return "Yesterday";
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

function statusClass(status: MaintenanceUpdateStatus) {
  return status.toLowerCase().replace(/\s+/g, "-");
}

export function MaintenanceUpdatesExperience({ state, onBack, onSwitchRole }: Props) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All statuses");
  const [categoryFilter, setCategoryFilter] = useState("All categories");
  const [sortOrder, setSortOrder] = useState("Newest update");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const updates = getMaintenanceUpdates(state);
  const selected = updates.find((update) => update.id === selectedId);
  const categories = [...new Set(updates.map((update) => update.category))].sort();
  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return updates
      .filter(
        (update) =>
          (statusFilter === "All statuses" || update.status === statusFilter) &&
          (categoryFilter === "All categories" || update.category === categoryFilter) &&
          (!normalizedQuery ||
            `${update.placeName} ${update.title}`.toLowerCase().includes(normalizedQuery)),
      )
      .sort((a, b) =>
        sortOrder === "Oldest update"
          ? a.lastUpdatedAt.localeCompare(b.lastUpdatedAt)
          : b.lastUpdatedAt.localeCompare(a.lastUpdatedAt),
      );
  }, [categoryFilter, query, sortOrder, statusFilter, updates]);
  const count = (status: MaintenanceUpdateStatus) =>
    updates.filter((update) => update.status === status).length;

  const resetFilters = () => {
    setQuery("");
    setStatusFilter("All statuses");
    setCategoryFilter("All categories");
    setSortOrder("Newest update");
  };

  return (
    <div className="campus-admin-page campus-maintenance-updates">
      <div className="campus-demo-workspace-actions campus-admin-actions">
        <button
          type="button"
          onClick={selected ? () => setSelectedId(null) : onBack}
          className="campus-demo-workspace-back"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {selected ? "Back to Maintenance Updates" : "Back to Student / Faculty"}
        </button>
        <button type="button" onClick={onSwitchRole} className="campus-demo-switch-role">
          Switch role
        </button>
      </div>

      <header className="campus-admin-heading">
        <span className="campus-admin-heading-icon">
          <Wrench />
        </span>
        <div>
          <h2>{selected ? selected.title : "Maintenance Updates"}</h2>
          <p>
            {selected
              ? selected.placeName
              : "Follow cleaning and maintenance activity across public places."}
          </p>
        </div>
      </header>

      {selected ? (
        <UpdateDetails update={selected} />
      ) : (
        <>
          <div className="campus-admin-metric-grid campus-maintenance-metrics">
            <Metric label="Total activities" value={updates.length} />
            <Metric label="In progress" value={count("In Progress")} />
            <Metric label="Scheduled" value={count("Scheduled")} />
            <Metric label="Completed" value={count("Completed")} />
          </div>
          <p className="campus-maintenance-disclosure">Illustrative maintenance updates</p>
          <label className="campus-admin-search">
            <Search className="h-4 w-4" aria-hidden="true" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search places or maintenance titles"
            />
          </label>
          <div className="campus-maintenance-filters">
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
              Category
              <select
                value={categoryFilter}
                onChange={(event) => setCategoryFilter(event.target.value)}
              >
                <option>All categories</option>
                {categories.map((category) => (
                  <option key={category}>{category}</option>
                ))}
              </select>
            </label>
            <label className="campus-admin-field">
              Sort
              <select value={sortOrder} onChange={(event) => setSortOrder(event.target.value)}>
                <option>Newest update</option>
                <option>Oldest update</option>
              </select>
            </label>
          </div>
          {filtered.length ? (
            <div className="campus-maintenance-update-list" aria-live="polite">
              {filtered.map((update) => (
                <UpdateCard
                  key={update.id}
                  update={update}
                  onOpen={() => setSelectedId(update.id)}
                />
              ))}
            </div>
          ) : (
            <div className="campus-maintenance-empty">
              <p>No maintenance updates match these filters.</p>
              <button type="button" onClick={resetFilters}>
                Reset filters
              </button>
            </div>
          )}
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

function UpdateCard({ update, onOpen }: { update: MaintenanceUpdate; onOpen: () => void }) {
  return (
    <article className="campus-maintenance-card">
      <div className="campus-maintenance-card-top">
        <span className={`campus-maintenance-status is-${statusClass(update.status)}`}>
          {update.status}
        </span>
        <span className="campus-maintenance-category">{update.category}</span>
      </div>
      <h3>{update.title}</h3>
      <p className="campus-maintenance-place">
        <MapPin aria-hidden="true" />
        {update.placeName}
      </p>
      <div className="campus-maintenance-progress-label">
        <span>Progress</span>
        <strong>{update.progressPercent}%</strong>
      </div>
      <div
        className="campus-maintenance-progress"
        role="progressbar"
        aria-label={`${update.title} progress`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={update.progressPercent}
      >
        <span
          className={`is-${statusClass(update.status)}`}
          style={{ width: `${update.progressPercent}%` }}
        />
      </div>
      <p className="campus-maintenance-assigned">Assigned: {update.assignedTeam}</p>
      <p className="campus-maintenance-updated">
        <CalendarDays aria-hidden="true" />
        Updated {dateLabel(update.lastUpdatedAt)}
      </p>
      <button type="button" className="campus-maintenance-view" onClick={onOpen}>
        View details <span aria-hidden="true">→</span>
      </button>
    </article>
  );
}

function UpdateDetails({ update }: { update: MaintenanceUpdate }) {
  const endDate = update.completedAt ?? update.scheduledAt;
  const timeline = update.timeline.filter((item) => {
    const label = item.label.toLowerCase();
    return update.status === "Completed" || !label.includes("completed");
  });
  return (
    <div className="campus-maintenance-details">
      <div className="campus-admin-info-line">
        <span>Place</span>
        <strong>
          {update.placeName} | {update.placeCategory}
        </strong>
      </div>
      <div className="campus-admin-info-line">
        <span>Category</span>
        <strong>{update.category}</strong>
      </div>
      <div className="campus-admin-info-line">
        <span>Description</span>
        <strong>{update.description}</strong>
      </div>
      <div className="campus-admin-info-line">
        <span>Status and progress</span>
        <strong>
          {update.status} | {update.progressPercent}%
        </strong>
      </div>
      <div className="campus-admin-info-line">
        <span>Assigned team or staff</span>
        <strong>{update.assignedTeam}</strong>
      </div>
      <div className="campus-admin-info-line">
        <span>Created</span>
        <strong>{dateLabel(update.createdAt)}</strong>
      </div>
      <div className="campus-admin-info-line">
        <span>Last updated</span>
        <strong>{dateLabel(update.lastUpdatedAt)}</strong>
      </div>
      {endDate && (
        <div className="campus-admin-info-line">
          <span>{update.completedAt ? "Completed" : "Scheduled"}</span>
          <strong>{dateLabel(endDate)}</strong>
        </div>
      )}
      {update.relatedComplaintId && (
        <div className="campus-admin-info-line">
          <span>Related complaint</span>
          <strong>{update.relatedComplaintId}</strong>
        </div>
      )}
      <section className="campus-maintenance-timeline" aria-labelledby="maintenance-timeline-title">
        <h3 id="maintenance-timeline-title">Activity timeline</h3>
        {timeline.map((item) => (
          <div className="campus-maintenance-event" key={item.id}>
            <span aria-hidden="true" />
            <div>
              <strong>{item.label}</strong>
              <time>{dateLabel(item.date)}</time>
            </div>
          </div>
        ))}
      </section>
      <p className="campus-maintenance-disclosure">Illustrative maintenance update</p>
    </div>
  );
}
