import { createFileRoute } from "@tanstack/react-router";
import AddRoadPanel from "@/components/panels/AddRoadPanel";

export const Route = createFileRoute("/_app/add-road")({
  component: AddRoadPanel,
  head: () => ({ meta: [{ title: "Add Road · NEXUS-3D" }] }),
});