import { createFileRoute } from "@tanstack/react-router";
import { AppEntry } from "@/components/AppEntry";

export const Route = createFileRoute("/app")({
  head: () => ({
    meta: [
      { title: "CampusOps AI Demo" },
      {
        name: "description",
        content:
          "Explore the CampusOps AI demo with a student, administrator, or maintenance role.",
      },
    ],
  }),
  component: AppEntry,
});
