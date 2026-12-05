// Floating city names, rendered as a DOM overlay above the canvas.
// The projector writes each node's transform every frame, so the labels track
// the camera while orbiting and zooming.
export default function CityLabels({ labels, hoveredId, nodes }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {labels.map((label) => (
        <div
          key={label.id}
          ref={(el) => {
            if (el) nodes.current.set(label.id, el);
            else nodes.current.delete(label.id);
          }}
          className="absolute left-0 top-0 opacity-0 will-change-transform"
        >
          <div className="flex flex-col items-center">
            <div
              className="city-tag"
              style={{
                borderColor: `${label.color}66`,
                boxShadow: `0 0 18px ${label.color}33`,
                color: label.state === "selected" ? "#facc15" : "#e2f6ff",
              }}
            >
              <span
                className="inline-block h-1.5 w-1.5 rounded-full"
                style={{ background: label.color, boxShadow: `0 0 8px ${label.color}` }}
              />
              {label.name}
            </div>
            {hoveredId === label.id && (
              <div className="city-tip">
                <div className="text-cyan-300">{label.name}</div>
                <div>
                  {label.degree} road{label.degree === 1 ? "" : "s"} linked
                </div>
                {label.componentLabel && (
                  <div className="text-slate-500">{label.componentLabel}</div>
                )}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}