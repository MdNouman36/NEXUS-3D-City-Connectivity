import { createFileRoute } from "@tanstack/react-router";
import CreateCityPanel from "@/components/panels/CreateCityPanel";

export const Route = createFileRoute("/_app/create-city")({
  component: CreateCityPanel,
  head: () => ({ meta: [{ title: "Create City · NEXUS-3D" }] }),
});