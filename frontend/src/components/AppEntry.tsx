import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  GraduationCap,
  LogOut,
  ShieldCheck,
  Sparkles,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useState } from "react";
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

export function AppEntry() {
  const [selectedRole, setSelectedRole] = useState<CampusDemoRole | null>(null);
  const [sessionLoaded, setSessionLoaded] = useState(false);

  useEffect(() => {
    setSelectedRole(getCampusDemoRole());
    setSessionLoaded(true);
  }, []);

  const enterDemo = (role: CampusDemoRole) => {
    setCampusDemoRole(role);
    setSelectedRole(role);
  };

  const switchRole = () => {
    clearCampusDemoRole();
    setSelectedRole(null);
  };

  const activeRole = demoRoles.find((role) => role.id === selectedRole);

  return (
    <main className="campus-demo-stage">
      <Link to="/" className="campus-demo-back" aria-label="Return to CampusOps AI homepage">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to campus</span>
      </Link>

      <div className="phone-shell campus-demo-phone" aria-label="CampusOps AI mobile demo">
        <div className="phone-highlight" />
        <div className="phone-screen campus-demo-screen">
          <div className="phone-status-bar campus-demo-status" aria-hidden="true">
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

            {!sessionLoaded ? (
              <section className="campus-demo-sheet campus-demo-loading" role="status">
                <span className="campus-demo-loader" aria-hidden="true" />
                <p>Preparing your demo…</p>
              </section>
            ) : activeRole ? (
              <section className="campus-demo-sheet campus-demo-active" aria-live="polite">
                <span className="campus-demo-active-icon">
                  <activeRole.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <span className="campus-demo-overline">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  Demo access ready
                </span>
                <h2>You’re exploring as {activeRole.title}</h2>
                <p className="campus-demo-active-description">{activeRole.description}</p>
                <div className="campus-demo-note">
                  Your demo role is saved on this device. Campus workflows will be added in a later
                  step.
                </div>
                <button type="button" onClick={switchRole} className="campus-demo-primary">
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                  Log out / Switch Role
                </button>
                <Link to="/" className="campus-demo-home-link">
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Return to homepage
                </Link>
              </section>
            ) : (
              <section className="campus-demo-sheet" aria-labelledby="demo-role-title">
                <div className="campus-demo-section-heading">
                  <div>
                    <h2 id="demo-role-title">Choose your role</h2>
                    <p>Select a profile to explore the demo</p>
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
