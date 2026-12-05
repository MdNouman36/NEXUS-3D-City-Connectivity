import { createFileRoute } from "@tanstack/react-router";
import ReachabilityPanel from "@/components/panels/ReachabilityPanel";

export const Route = createFileRoute("/_app/reachability")({
  component: ReachabilityPanel,
  head: () => ({ meta: [{ title: "Reachability Analysis · NEXUS-3D" }] }),
});