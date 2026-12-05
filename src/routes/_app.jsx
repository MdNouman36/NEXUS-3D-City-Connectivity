import { createFileRoute } from "@tanstack/react-router";
import AppShell from "@/components/layout/AppShell";

export const Route = createFileRoute("/_app")({
  component: AppShell,
  head: () => ({
    meta: [{ title: "NEXUS-3D // City Connectivity Simulator" }],
  }),
});