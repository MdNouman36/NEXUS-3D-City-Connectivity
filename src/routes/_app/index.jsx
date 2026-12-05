import { createFileRoute } from "@tanstack/react-router";
import OverviewPanel from "@/components/panels/OverviewPanel";

export const Route = createFileRoute("/_app/")({
  component: OverviewPanel,
  head: () => ({
    meta: [
      { title: "Overview · NEXUS-3D City Connectivity" },
      {
        name: "description",
        content: "Live overview of the 3D city network: cities, roads, components and selection.",
      },
    ],
  }),
});