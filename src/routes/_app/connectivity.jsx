import { createFileRoute } from "@tanstack/react-router";
import ConnectivityPanel from "@/components/panels/ConnectivityPanel";

export const Route = createFileRoute("/_app/connectivity")({
  component: ConnectivityPanel,
  head: () => ({ meta: [{ title: "City Connection Checker · NEXUS-3D" }] }),
});