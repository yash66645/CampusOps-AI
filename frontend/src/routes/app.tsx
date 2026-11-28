import { createFileRoute } from "@tanstack/react-router";
import { AppEntry } from "@/components/AppEntry";

export const Route = createFileRoute("/app")({
  head: () => ({
    meta: [
      { title: "CampusOps AI | Campus Services" },
      {
        name: "description",
        content:
          "Explore CampusOps AI campus services as a student, administrator, or maintenance team member.",
      },
    ],
  }),
  component: AppEntry,
});
