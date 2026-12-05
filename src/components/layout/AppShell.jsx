import { Suspense, lazy, useState } from "react";
import { ClientOnly, Outlet } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SimulatorProvider } from "@/context/SimulatorContext";
import TopBar from "./TopBar";
import Sidebar from "./Sidebar";
import AlgorithmPanel from "./AlgorithmPanel";
import LoadingScreen from "./LoadingScreen";

const CityScene = lazy(() => import("@/components/scene/CityScene"));

export default function AppShell() {
  const [inspectorOpen, setInspectorOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(true);

  return (
    <SimulatorProvider>
      <div className="relative flex h-[100dvh] w-full flex-col overflow-hidden bg-[#030712] text-slate-100">
        <TopBar
          inspectorOpen={inspectorOpen}
          onToggleInspector={() => setInspectorOpen((value) => !value)}
        />

        <div className="flex min-h-0 flex-1 gap-3 px-3 pb-3 pt-1">
          <Sidebar />

          {/* Tool dock: its own column, so it never sits on top of the city. */}
          <section
            className={`pointer-events-auto fixed inset-x-2 bottom-2 z-20 flex h-[58vh] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#050b18]/92 backdrop-blur-xl transition-[width] duration-300 md:static md:inset-auto md:z-0 md:h-auto md:shrink-0 ${
              toolsOpen ? "md:w-[272px] xl:w-[284px]" : "md:w-[48px]"
            }`}
          >
            <div
              className={`hidden items-center justify-between border-b border-white/10 px-3 py-1.5 md:flex ${
                toolsOpen ? "" : "md:hidden"
              }`}
            >
              <span className="hud-label">Tool panel</span>
              <button
                type="button"
                className="icon-btn !h-6 !w-6"
                onClick={() => setToolsOpen(false)}
                aria-label="Collapse tool panel"
                title="Collapse tool panel"
              >
                <ChevronLeft size={12} />
              </button>
            </div>

            <div
              className={`hud-scroll min-h-0 flex-1 overflow-y-auto ${
                toolsOpen ? "" : "md:hidden"
              }`}
            >
              <Outlet />
            </div>

            {!toolsOpen && (
              <button
                type="button"
                onClick={() => setToolsOpen(true)}
                className="hidden h-full w-full flex-col items-center gap-3 pt-3 text-slate-400 transition hover:bg-white/[0.03] hover:text-cyan-200 md:flex"
                aria-label="Expand tool panel"
                title="Expand tool panel"
              >
                <ChevronRight size={14} />
                <span className="font-mono text-[9px] uppercase tracking-[0.24em] [writing-mode:vertical-rl]">
                  Tools
                </span>
              </button>
            )}
          </section>

          {/* Dedicated 3D stage: takes every pixel the docks leave free. */}
          <main className="relative min-w-0 flex-1 overflow-hidden rounded-2xl border border-white/10 bg-[#030712]">
            <ClientOnly fallback={<div className="absolute inset-0 bg-[#030712]" />}>
              <Suspense fallback={<div className="absolute inset-0 bg-[#030712]" />}>
                <CityScene />
              </Suspense>
            </ClientOnly>
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,transparent_45%,rgba(3,7,18,0.62)_100%)]" />
          </main>

          <AlgorithmPanel open={inspectorOpen} onClose={() => setInspectorOpen(false)} />
        </div>

        <LoadingScreen />
      </div>
    </SimulatorProvider>
  );
}