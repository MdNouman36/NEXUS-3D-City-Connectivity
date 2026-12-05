import { useState } from "react";
import { AlertTriangle, RotateCcw, Trash2, X } from "lucide-react";
import { useSimulator } from "@/context/SimulatorContext";

export default function ResetDialog({ open, onClose }) {
  const { resetSample, clearNetwork } = useSimulator();

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-[#02060f]/80 p-4 backdrop-blur-sm">
      <div className="glass-panel w-full max-w-md rounded-2xl p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-lg border border-amber-400/30 bg-amber-400/10 text-amber-300">
              <AlertTriangle size={16} />
            </span>
            <div>
              <h3 className="font-display text-[12px] uppercase tracking-[0.2em] text-slate-100">
                Reset Simulation
              </h3>
              <p className="mt-1 text-[11px] text-slate-500">
                This replaces the current city graph.
              </p>
            </div>
          </div>
          <button type="button" className="icon-btn !h-7 !w-7" onClick={onClose} aria-label="Close">
            <X size={13} />
          </button>
        </div>

        <div className="mt-4 space-y-2">
          <button
            type="button"
            className="flex w-full items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3 text-left transition hover:border-cyan-400/40 hover:bg-cyan-400/[0.07]"
            onClick={() => {
              resetSample();
              onClose();
            }}
          >
            <RotateCcw size={15} className="text-cyan-300" />
            <span>
              <span className="block font-mono text-[10.5px] uppercase tracking-[0.14em] text-slate-200">
                Restore sample network
              </span>
              <span className="mt-0.5 block text-[11px] text-slate-500">
                8 cities, 7 roads, 2 components
              </span>
            </span>
          </button>

          <button
            type="button"
            className="flex w-full items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3 text-left transition hover:border-red-400/40 hover:bg-red-400/[0.07]"
            onClick={() => {
              clearNetwork();
              onClose();
            }}
          >
            <Trash2 size={15} className="text-red-400" />
            <span>
              <span className="block font-mono text-[10.5px] uppercase tracking-[0.14em] text-slate-200">
                Clear entire network
              </span>
              <span className="mt-0.5 block text-[11px] text-slate-500">
                Removes every city and road
              </span>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}