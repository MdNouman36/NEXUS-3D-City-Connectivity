import { createFileRoute } from "@tanstack/react-router";
import CodePanel from "@/components/panels/CodePanel";

export const Route = createFileRoute("/_app/code")({
  component: CodePanel,
  head: () => ({ meta: [{ title: "C Implementation · NEXUS-3D" }] }),
});