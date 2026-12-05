import { createFileRoute } from "@tanstack/react-router";
import GraphPanel from "@/components/panels/GraphPanel";

export const Route = createFileRoute("/_app/graph")({
  component: GraphPanel,
  head: () => ({ meta: [{ title: "Graph Representation · NEXUS-3D" }] }),
});