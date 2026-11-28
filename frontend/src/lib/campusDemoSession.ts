export type CampusDemoRole = "student-faculty" | "facility-administrator" | "maintenance-staff";

const campusDemoRoleKey = "campusops.demoRole";
const campusDemoRoles: CampusDemoRole[] = [
  "student-faculty",
  "facility-administrator",
  "maintenance-staff",
];

export function getCampusDemoRole(): CampusDemoRole | null {
  if (typeof window === "undefined") return null;
  const role = window.localStorage.getItem(campusDemoRoleKey);
  return campusDemoRoles.includes(role as CampusDemoRole) ? (role as CampusDemoRole) : null;
}

export function setCampusDemoRole(role: CampusDemoRole) {
  if (typeof window !== "undefined") window.localStorage.setItem(campusDemoRoleKey, role);
}

export function clearCampusDemoRole() {
  if (typeof window !== "undefined") window.localStorage.removeItem(campusDemoRoleKey);
}
