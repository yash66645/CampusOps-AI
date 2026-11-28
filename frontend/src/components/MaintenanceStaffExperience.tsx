import { useState } from "react";
import { ArrowLeft, LogOut, Wrench } from "lucide-react";
import {
  ADMIN_STAFF,
  getPlace,
  updateTaskAndLinkedComplaint,
  type AdminWorkspaceState,
  type TaskStatus,
} from "@/lib/adminWorkspaceData";

export type MaintenanceScreenId =
  "assigned-tasks" | "task-details" | "update-progress" | "resolution-evidence";
type Props = {
  screen: MaintenanceScreenId;
  state: AdminWorkspaceState;
  onChange: (state: AdminWorkspaceState) => void;
  onBack: () => void;
  onSwitchRole: () => void;
};

const titles = {
  "assigned-tasks": "My Assigned Tasks",
  "task-details": "Task Details",
  "update-progress": "Update Progress",
  "resolution-evidence": "Resolution Evidence",
};

export function MaintenanceStaffExperience({
  screen,
  state,
  onChange,
  onBack,
  onSwitchRole,
}: Props) {
  const [staffId, setStaffId] = useState(ADMIN_STAFF[0].id);
  const [taskId, setTaskId] = useState<string | null>(null);
  const [evidence, setEvidence] = useState("");
  const [notice, setNotice] = useState("");
  const staff = ADMIN_STAFF.find((item) => item.id === staffId) ?? ADMIN_STAFF[0];
  const assignedTasks = state.tasks.filter((task) => task.assignedStaffId === staff.id);
  const currentTask = state.tasks.find((task) => task.id === taskId) ?? assignedTasks[0];
  const complaint =
    currentTask && state.complaints.find((item) => item.id === currentTask.complaintId);
  const place = complaint ? getPlace(complaint.placeId) : undefined;

  const updateTask = (
    changes: Partial<Pick<(typeof state.tasks)[number], "status" | "evidence">>,
  ) => {
    if (!currentTask) return;
    onChange(updateTaskAndLinkedComplaint(state, currentTask.id, changes));
  };

  return (
    <div className="campus-admin-page">
      <div className="campus-demo-workspace-actions campus-admin-actions">
        <button
          type="button"
          onClick={taskId ? () => setTaskId(null) : onBack}
          className="campus-demo-workspace-back"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {taskId ? "Back to My Work" : "Back to My Work"}
        </button>
        <button type="button" onClick={onSwitchRole} className="campus-demo-switch-role">
          <LogOut className="h-4 w-4" aria-hidden="true" />
          Switch role
        </button>
      </div>
      <header className="campus-admin-heading">
        <span className="campus-admin-heading-icon">
          <Wrench />
        </span>
        <div>
          <h2>{taskId ? currentTask?.id : titles[screen]}</h2>
          <p>Illustrative task assignments shared with the administrator workspace.</p>
        </div>
      </header>
      <label className="campus-admin-field">
        Staff profile
        <select
          value={staffId}
          onChange={(event) => {
            setStaffId(event.target.value);
            setTaskId(null);
          }}
        >
          {ADMIN_STAFF.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name} · {item.assignedLocation}
            </option>
          ))}
        </select>
      </label>

      {currentTask && (screen !== "assigned-tasks" || taskId) ? (
        <div className="campus-admin-detail">
          <Info label="Place" value={`${place?.name ?? "Unknown place"} · ${place?.city ?? ""}`} />
          <Info label="Issue" value={currentTask.description} />
          <Info label="Priority" value={currentTask.priority} />
          <Info label="Due" value={currentTask.dueAt} />
          <Info label="Status" value={currentTask.status} />
          <label>
            Status
            <select
              value={currentTask.status}
              onChange={(event) => {
                updateTask({ status: event.target.value as TaskStatus });
                setNotice("Task status updated and administrator metrics refreshed.");
              }}
            >
              {["Assigned", "In Progress", "Resolved"].map((status) => (
                <option key={status}>{status}</option>
              ))}
            </select>
          </label>
          <label>
            Resolution evidence notes
            <textarea
              value={evidence || currentTask.evidence || ""}
              onChange={(event) => setEvidence(event.target.value)}
              placeholder="Describe the completed cleaning or repair."
              rows={3}
            />
          </label>
          <button
            type="button"
            className="campus-demo-primary campus-admin-save"
            onClick={() => {
              updateTask({
                status: "Resolved",
                evidence: evidence.trim() || "Completion checked by assigned maintenance staff.",
              });
              setNotice("Completion recorded and complaint status updated.");
            }}
          >
            Submit Resolution Evidence
          </button>
          {notice && (
            <p className="campus-admin-notice" role="status">
              {notice}
            </p>
          )}
        </div>
      ) : (
        <>
          <div className="campus-admin-staff-summary">
            <strong>{assignedTasks.length}</strong>
            <span>assigned tasks</span>
            <span>
              {staff.employeeId} · {staff.availability}
            </span>
          </div>
          <p className="campus-admin-results-count">
            {assignedTasks.length} tasks for {staff.name}
          </p>
          <div className="campus-admin-record-list">
            {assignedTasks.map((task) => {
              const linked = state.complaints.find((item) => item.id === task.complaintId);
              const taskPlace = linked ? getPlace(linked.placeId) : undefined;
              return (
                <button
                  type="button"
                  className="campus-admin-record"
                  key={task.id}
                  onClick={() => setTaskId(task.id)}
                >
                  <span className="campus-admin-record-top">
                    <b>
                      {task.id} · {taskPlace?.name}
                    </b>
                    <span className={`campus-admin-priority is-${task.priority.toLowerCase()}`}>
                      {task.priority}
                    </span>
                  </span>
                  <span>
                    {taskPlace?.city} · Due {task.dueAt}
                  </span>
                  <span className="campus-admin-record-bottom">
                    <span>{task.description}</span>
                    <span className="campus-admin-status">{task.status}</span>
                  </span>
                </button>
              );
            })}
          </div>
          {!assignedTasks.length && (
            <p className="campus-admin-empty">
              No tasks are currently assigned to this staff profile.
            </p>
          )}
        </>
      )}
      <p className="campus-admin-disclosure">
        Changes are saved in this browser only and are not shared with a production service.
      </p>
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
