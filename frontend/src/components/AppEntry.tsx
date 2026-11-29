import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Activity,
  AlertCircle,
  BarChart3,
  BadgeCheck,
  Check,
  ClipboardList,
  FileText,
  GraduationCap,
  LogOut,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useState } from "react";
import { CampusPlacesExperience } from "@/components/CampusPlacesExperience";
import { SubmitReviewExperience } from "@/components/SubmitReviewExperience";
import {
  AdminWorkspaceExperience,
  type AdminScreenId,
} from "@/components/AdminWorkspaceExperience";
import {
  MaintenanceStaffExperience,
  type MaintenanceScreenId,
} from "@/components/MaintenanceStaffExperience";
import { ReportIssueExperience } from "@/components/ReportIssueExperience";
import { MyComplaintsExperience } from "@/components/MyComplaintsExperience";
import { MaintenanceUpdatesExperience } from "@/components/MaintenanceUpdatesExperience";
import {
  createSubmittedComplaint,
  createComplaintId,
  createInitialAdminWorkspaceState,
  loadAdminWorkspaceState,
  saveAdminWorkspaceState,
  updateComplaintAiAssessment,
  type AdminWorkspaceState,
} from "@/lib/adminWorkspaceData";
import {
  clearCampusDemoRole,
  getCampusDemoRole,
  setCampusDemoRole,
  type CampusDemoRole,
} from "@/lib/campusDemoSession";

const demoRoles: Array<{
  id: CampusDemoRole;
  title: string;
  description: string;
  buttonLabel: string;
  icon: LucideIcon;
}> = [
  {
    id: "student-faculty",
    title: "Student / Faculty",
    description: "Report campus issues and track maintenance requests.",
    buttonLabel: "Continue as Student",
    icon: GraduationCap,
  },
  {
    id: "facility-administrator",
    title: "Facility Administrator",
    description: "Manage complaints, prioritise issues and assign maintenance teams.",
    buttonLabel: "Continue as Admin",
    icon: ShieldCheck,
  },
  {
    id: "maintenance-staff",
    title: "Maintenance Staff",
    description: "View assigned tasks, update repairs and submit evidence.",
    buttonLabel: "Continue as Maintenance Staff",
    icon: Wrench,
  },
];

type DemoEntry = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  placeholder: string;
  actionLabel?: string;
  wide?: boolean;
};

type RoleExperience = {
  label: string;
  description: string;
  entries: DemoEntry[];
};

function isAdminScreen(entry: DemoEntry | null): entry is DemoEntry & { id: AdminScreenId } {
  return (
    !!entry &&
    [
      "admin-overview",
      "complaints-management",
      "place-management",
      "maintenance-assignments",
      "analytics",
    ].includes(entry.id)
  );
}

function isMaintenanceScreen(
  entry: DemoEntry | null,
): entry is DemoEntry & { id: MaintenanceScreenId } {
  return (
    !!entry &&
    ["assigned-tasks", "task-details", "update-progress", "resolution-evidence"].includes(entry.id)
  );
}

const roleExperiences: Record<CampusDemoRole, RoleExperience> = {
  "student-faculty": {
    label: "Student / Faculty",
    description: "Explore campus places and cleanliness services.",
    entries: [
      {
        id: "explore-places",
        title: "Explore Places",
        description: "Discover and explore cleanliness information for public places across India.",
        icon: MapPin,
        placeholder: "Place discovery and place details will be added in a later step.",
        actionLabel: "Explore places",
      },
      {
        id: "report-problem",
        title: "Report an Issue",
        description:
          "Report cleanliness problems at public places and help improve hygiene standards.",
        icon: AlertCircle,
        placeholder: "Report cleanliness problems at public places.",
        actionLabel: "Report an issue",
      },
      {
        id: "maintenance-updates",
        title: "Maintenance Updates",
        description: "See ongoing cleaning and maintenance activities across public places.",
        icon: Wrench,
        placeholder: "View current illustrative cleaning and maintenance activities.",
        actionLabel: "View updates",
      },
      {
        id: "submit-review",
        title: "Submit a Review",
        description: "Share your experience about a public place.",
        icon: MessageCircle,
        placeholder: "Share your experience about a public place.",
        actionLabel: "Write a review",
      },
      {
        id: "my-complaints",
        title: "My Complaints",
        description: "Track your submitted complaints and their progress.",
        icon: ClipboardList,
        placeholder: "Complaint tracking will be added in a later step.",
        actionLabel: "View complaints",
      },
    ],
  },
  "facility-administrator": {
    label: "Facility Administrator",
    description: "A starting point for campus cleanliness operations.",
    entries: [
      {
        id: "admin-overview",
        title: "Dashboard Overview",
        description: "View your workspace and facility activity.",
        icon: BarChart3,
        placeholder: "The administrator overview is a placeholder; no complaint data is shown.",
        actionLabel: "Open overview",
      },
      {
        id: "complaints-management",
        title: "Complaints Management",
        description: "Review and manage reported campus issues.",
        icon: ClipboardList,
        placeholder: "Complaint management and AI suggestions will be added in a later step.",
        actionLabel: "Review complaints",
      },
      {
        id: "place-management",
        title: "Place Management",
        description: "Manage campus facilities and locations.",
        icon: MapPin,
        placeholder: "Campus place management will be added in a later step.",
        actionLabel: "Manage places",
      },
      {
        id: "maintenance-assignments",
        title: "Maintenance Assignments",
        description: "Coordinate maintenance staff and tasks.",
        icon: Wrench,
        placeholder: "Maintenance assignments will be added in a later step.",
        actionLabel: "View assignments",
      },
      {
        id: "analytics",
        title: "Analytics",
        description: "Monitor cleanliness and maintenance performance.",
        icon: Activity,
        placeholder: "No published analytics are available yet.",
        actionLabel: "View analytics",
        wide: true,
      },
    ],
  },
  "maintenance-staff": {
    label: "Maintenance Staff",
    description: "A starting point for maintenance work and updates.",
    entries: [
      {
        id: "assigned-tasks",
        title: "My Assigned Tasks",
        description: "View the maintenance tasks assigned to you.",
        icon: ClipboardList,
        placeholder: "No assigned tasks are available yet.",
        actionLabel: "View assigned tasks",
      },
      {
        id: "task-details",
        title: "Task Details",
        description: "Review issue descriptions and locations.",
        icon: FileText,
        placeholder: "Task details will be added with the maintenance workflow.",
        actionLabel: "Review task details",
      },
      {
        id: "update-progress",
        title: "Update Progress",
        description: "Update the status of your assigned work.",
        icon: Activity,
        placeholder: "Task progress updates will be added in a later step.",
        actionLabel: "Update progress",
      },
      {
        id: "resolution-evidence",
        title: "Resolution Evidence",
        description: "Submit photos and evidence of completed work.",
        icon: BadgeCheck,
        placeholder: "Resolution evidence submission will be added in a later step.",
        actionLabel: "Submit evidence",
      },
    ],
  },
};

export function AppEntry() {
  const [selectedRole, setSelectedRole] = useState<CampusDemoRole | null>(null);
  const [openEntry, setOpenEntry] = useState<DemoEntry | null>(null);
  const [sessionLoaded, setSessionLoaded] = useState(false);
  const [adminWorkspaceState, setAdminWorkspaceState] = useState<AdminWorkspaceState>(
    createInitialAdminWorkspaceState,
  );
  const [adminStateLoaded, setAdminStateLoaded] = useState(false);

  useEffect(() => {
    setSelectedRole(getCampusDemoRole());
    setSessionLoaded(true);
    setAdminWorkspaceState(loadAdminWorkspaceState());
    setAdminStateLoaded(true);
  }, []);

  useEffect(() => {
    if (adminStateLoaded) saveAdminWorkspaceState(adminWorkspaceState);
  }, [adminStateLoaded, adminWorkspaceState]);

  const enterDemo = (role: CampusDemoRole) => {
    setCampusDemoRole(role);
    setSelectedRole(role);
    setOpenEntry(null);
  };

  const switchRole = () => {
    clearCampusDemoRole();
    setSelectedRole(null);
    setOpenEntry(null);
  };

  const activeRole = demoRoles.find((role) => role.id === selectedRole);
  const activeExperience = selectedRole ? roleExperiences[selectedRole] : null;
  const isStudentWorkspace = selectedRole === "student-faculty";
  const isOperationsWorkspace = selectedRole !== null && !isStudentWorkspace;
  const operationsHeading =
    selectedRole === "facility-administrator" ? "Administration" : "My Work";
  const operationsSubtitle =
    selectedRole === "facility-administrator"
      ? "Manage your campus facilities."
      : "Your maintenance workspace.";
  const operationsRoleLabel =
    selectedRole === "facility-administrator" ? "Administrator" : "Maintenance Staff";
  const OperationsRoleIcon = selectedRole === "facility-administrator" ? ShieldCheck : Wrench;
  const studentServices =
    activeExperience?.entries.filter((entry) => entry.id !== "my-complaints") ?? [];
  const studentComplaints = activeExperience?.entries.find((entry) => entry.id === "my-complaints");

  return (
    <main className="campus-demo-stage">
      <Link to="/" className="campus-demo-back" aria-label="Return to CampusOps AI homepage">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to campus</span>
      </Link>

      <div className="phone-shell campus-demo-phone" aria-label="CampusOps AI mobile app">
        <div className="phone-highlight" />
        <div className="phone-screen campus-demo-screen">
          <div
            className={`phone-status-bar campus-demo-status${isStudentWorkspace ? " campus-demo-student-status" : isOperationsWorkspace ? " campus-demo-operations-status" : ""}`}
            aria-hidden="true"
          >
            <span className="phone-status-time">9:41</span>
            <span className="phone-dynamic-island">
              <span className="phone-island-camera" />
            </span>
            <span className="phone-status-icons">
              <span className="phone-signal">
                <span />
                <span />
                <span />
                <span />
              </span>
              <span className="phone-wifi" />
              <span className="phone-battery">
                <span />
              </span>
            </span>
          </div>

          <div className="campus-demo-content">
            {!selectedRole && (
              <section className="campus-demo-blue-panel">
                <div className="campus-demo-brand">
                  <span className="campus-demo-brand-icon">
                    <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span>CampusOps AI</span>
                </div>
                <p className="campus-demo-eyebrow">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Campus services, connected
                </p>
                <h1>Welcome to CampusOps AI</h1>
                <p className="campus-demo-subtitle">Smarter campus maintenance starts here.</p>
              </section>
            )}

            {!sessionLoaded ? (
              <section className="campus-demo-sheet campus-demo-loading" role="status">
                <span className="campus-demo-loader" aria-hidden="true" />
                <p>Preparing your workspace…</p>
              </section>
            ) : activeRole && activeExperience ? (
              <section
                className={`campus-demo-sheet campus-demo-workspace${isStudentWorkspace ? " campus-demo-student-workspace" : isOperationsWorkspace ? " campus-demo-operations-workspace" : ""}`}
                aria-live="polite"
              >
                {openEntry?.id === "explore-places" && isStudentWorkspace ? (
                  <CampusPlacesExperience
                    reviews={adminWorkspaceState.reviews}
                    onBack={() => setOpenEntry(null)}
                    onSwitchRole={switchRole}
                    onWriteReview={() =>
                      setOpenEntry(
                        activeExperience.entries.find((entry) => entry.id === "submit-review") ??
                          null,
                      )
                    }
                  />
                ) : openEntry?.id === "submit-review" && isStudentWorkspace ? (
                  <SubmitReviewExperience
                    state={adminWorkspaceState}
                    onChange={(update) => setAdminWorkspaceState(update)}
                    onBack={() => setOpenEntry(null)}
                    onSwitchRole={switchRole}
                  />
                ) : openEntry?.id === "report-problem" && isStudentWorkspace ? (
                  <ReportIssueExperience
                    onBack={() => setOpenEntry(null)}
                    onSwitchRole={switchRole}
                    onSubmit={(input) => {
                      const id = createComplaintId(adminWorkspaceState.complaints);
                      setAdminWorkspaceState((state) => createSubmittedComplaint(state, input));
                      return id;
                    }}
                    onAssessment={(id, result, status) =>
                      setAdminWorkspaceState((state) =>
                        updateComplaintAiAssessment(
                          state,
                          id,
                          result,
                          status === "completed" ? undefined : status,
                        ),
                      )
                    }
                  />
                ) : openEntry?.id === "my-complaints" && isStudentWorkspace ? (
                  <MyComplaintsExperience
                    state={adminWorkspaceState}
                    onBack={() => setOpenEntry(null)}
                    onSwitchRole={switchRole}
                  />
                ) : openEntry?.id === "maintenance-updates" && isStudentWorkspace ? (
                  <MaintenanceUpdatesExperience
                    state={adminWorkspaceState}
                    onBack={() => setOpenEntry(null)}
                    onSwitchRole={switchRole}
                  />
                ) : selectedRole === "facility-administrator" && isAdminScreen(openEntry) ? (
                  <AdminWorkspaceExperience
                    screen={openEntry.id}
                    state={adminWorkspaceState}
                    onChange={setAdminWorkspaceState}
                    onBack={() => setOpenEntry(null)}
                    onSwitchRole={switchRole}
                  />
                ) : selectedRole === "maintenance-staff" && isMaintenanceScreen(openEntry) ? (
                  <MaintenanceStaffExperience
                    screen={openEntry.id}
                    state={adminWorkspaceState}
                    onChange={setAdminWorkspaceState}
                    onBack={() => setOpenEntry(null)}
                    onSwitchRole={switchRole}
                  />
                ) : openEntry ? (
                  <>
                    <div className="campus-demo-workspace-actions">
                      <button
                        type="button"
                        onClick={() => setOpenEntry(null)}
                        className="campus-demo-workspace-back"
                      >
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                        Back to {activeExperience.label}
                      </button>
                      <button
                        type="button"
                        onClick={switchRole}
                        className="campus-demo-switch-role"
                      >
                        <LogOut className="h-4 w-4" aria-hidden="true" />
                        Switch role
                      </button>
                    </div>
                    <div className="campus-demo-placeholder">
                      <span className="campus-demo-active-icon">
                        <openEntry.icon className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <span className="campus-demo-overline">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        Feature preview
                      </span>
                      <h2>{openEntry.title}</h2>
                      <p>{openEntry.placeholder}</p>
                      <div className="campus-demo-note">
                        This is a navigation placeholder. No live records or workflows are
                        connected.
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    {isStudentWorkspace ? (
                      <>
                        <header className="campus-demo-student-header">
                          <div className="campus-demo-student-welcome">
                            <h2>Welcome back!</h2>
                            <p>Here's what you can do today.</p>
                            <span className="campus-demo-student-role">
                              <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                              Student / Faculty
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={switchRole}
                            className="campus-demo-switch-role"
                          >
                            <LogOut className="h-4 w-4" aria-hidden="true" />
                            Switch role
                          </button>
                        </header>

                        <section aria-labelledby="campus-services-title">
                          <div className="campus-demo-student-section-heading">
                            <h3 id="campus-services-title">Campus Services</h3>
                            <span>Choose a service</span>
                          </div>
                          <div className="campus-demo-student-service-grid">
                            {studentServices.map((entry) => (
                              <button
                                key={entry.id}
                                type="button"
                                onClick={() => setOpenEntry(entry)}
                                className="campus-demo-student-card"
                              >
                                <span className="campus-demo-student-card-icon">
                                  <entry.icon className="h-5 w-5" aria-hidden="true" />
                                </span>
                                <span className="campus-demo-student-card-title">
                                  {entry.title}
                                </span>
                                <span className="campus-demo-student-card-description">
                                  {entry.description}
                                </span>
                                <span className="campus-demo-student-card-action">
                                  {entry.actionLabel}
                                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                </span>
                              </button>
                            ))}
                          </div>
                        </section>

                        {studentComplaints && (
                          <button
                            type="button"
                            onClick={() => setOpenEntry(studentComplaints)}
                            className="campus-demo-student-complaints"
                          >
                            <span className="campus-demo-student-card-icon">
                              <studentComplaints.icon className="h-5 w-5" aria-hidden="true" />
                            </span>
                            <span className="campus-demo-student-complaint-copy">
                              <span className="campus-demo-student-card-title">
                                {studentComplaints.title}
                              </span>
                              <span className="campus-demo-student-card-description">
                                {studentComplaints.description}
                              </span>
                            </span>
                            <ArrowRight
                              className="campus-demo-student-complaint-arrow h-4 w-4"
                              aria-hidden="true"
                            />
                          </button>
                        )}
                      </>
                    ) : isOperationsWorkspace ? (
                      <>
                        <header className="campus-demo-student-header">
                          <div className="campus-demo-student-welcome">
                            <h2>Welcome back!</h2>
                            <p>{operationsSubtitle}</p>
                            <span className="campus-demo-operations-role">
                              <OperationsRoleIcon className="h-3.5 w-3.5" aria-hidden="true" />
                              {operationsRoleLabel}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={switchRole}
                            className="campus-demo-switch-role"
                          >
                            <LogOut className="h-4 w-4" aria-hidden="true" />
                            Switch role
                          </button>
                        </header>

                        <section aria-labelledby="operations-section-title">
                          <div className="campus-demo-student-section-heading">
                            <h3 id="operations-section-title">{operationsHeading}</h3>
                          </div>
                          <div className="campus-demo-student-service-grid">
                            {activeExperience.entries.map((entry) => (
                              <button
                                key={entry.id}
                                type="button"
                                onClick={() => setOpenEntry(entry)}
                                className={`campus-demo-student-card${entry.wide ? " campus-demo-student-card-wide" : ""}`}
                              >
                                <span className="campus-demo-student-card-icon">
                                  <entry.icon className="h-5 w-5" aria-hidden="true" />
                                </span>
                                <span className="campus-demo-student-card-title">
                                  {entry.title}
                                </span>
                                <span className="campus-demo-student-card-description">
                                  {entry.description}
                                </span>
                                <span className="campus-demo-student-card-action">
                                  {entry.actionLabel}
                                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                </span>
                              </button>
                            ))}
                          </div>
                        </section>
                      </>
                    ) : (
                      <>
                        <div className="campus-demo-workspace-heading">
                          <div>
                            <p className="campus-demo-workspace-eyebrow">Workspace overview</p>
                            <h2>{activeExperience.label}</h2>
                            <p>{activeExperience.description}</p>
                          </div>
                          <button
                            type="button"
                            onClick={switchRole}
                            className="campus-demo-switch-role"
                          >
                            <LogOut className="h-4 w-4" aria-hidden="true" />
                            Switch role
                          </button>
                        </div>

                        <div className="campus-demo-role-list">
                          {activeExperience.entries.map((entry) => (
                            <button
                              key={entry.id}
                              type="button"
                              onClick={() => setOpenEntry(entry)}
                              className="campus-demo-role-card"
                            >
                              <span className="campus-demo-role-icon">
                                <entry.icon className="h-5 w-5" aria-hidden="true" />
                              </span>
                              <span className="campus-demo-role-copy">
                                <span className="campus-demo-role-title">{entry.title}</span>
                                <span className="campus-demo-role-description">
                                  {entry.description}
                                </span>
                                <span className="campus-demo-role-action">
                                  Open preview
                                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                </span>
                              </span>
                            </button>
                          ))}
                        </div>
                        <p className="campus-demo-workspace-footnote">
                          Preview navigation only. Product workflows will be added in later steps.
                        </p>
                      </>
                    )}
                  </>
                )}
              </section>
            ) : (
              <section className="campus-demo-sheet" aria-labelledby="demo-role-title">
                <div className="campus-demo-section-heading">
                  <div>
                    <h2 id="demo-role-title">Choose your role</h2>
                    <p>Choose a role to explore campus services.</p>
                  </div>
                  <span className="campus-demo-role-count">03 roles</span>
                </div>

                <div className="campus-demo-role-list">
                  {demoRoles.map((role) => (
                    <button
                      key={role.id}
                      type="button"
                      onClick={() => enterDemo(role.id)}
                      className="campus-demo-role-card"
                    >
                      <span className="campus-demo-role-icon">
                        <role.icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="campus-demo-role-copy">
                        <span className="campus-demo-role-title">{role.title}</span>
                        <span className="campus-demo-role-description">{role.description}</span>
                        <span className="campus-demo-role-action">
                          {role.buttonLabel}
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </span>
                    </button>
                  ))}
                </div>

                <p className="campus-demo-no-login">No registration or password needed</p>
                <Link to="/" className="campus-demo-home-link">
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Return to homepage
                </Link>
              </section>
            )}
          </div>
        </div>
      </div>

      <p className="campus-demo-stage-caption">A connected campus, one step at a time</p>
    </main>
  );
}
