import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import CityGround from "./CityGround";
import CityNode, { CITY_COLORS } from "./CityNode";
import CityLabels from "./CityLabels";
import LabelProjector from "./LabelProjector";
import Road from "./Road";
import PathVehicle from "./PathVehicle";
import { AmbientLight, DirectionalLight, OrbitControls, PointLight, SceneColor, SceneFog } from "./r3f";
import { useSimulator } from "@/context/SimulatorContext";

// Widen the lens when the stage is narrow (docked panels open) so the whole
// city ring and its floating labels stay inside the viewport.
function CameraFit() {
  const { camera, size } = useThree();

  useEffect(() => {
    const aspect = size.width / Math.max(size.height, 1);
    camera.fov = aspect < 0.95 ? 56 : 46;
    camera.updateProjectionMatrix();
  }, [camera, size.width, size.height]);

  return null;
}

export default function CityScene() {
  const {
    cities,
    roads,
    selectedId,
    hoveredId,
    setHoveredId,
    selectCity,
    cityVisualState,
    roadVisualState,
    traversal,
    components,
    degreeMap,
  } = useSimulator();
  const [autoRotate, setAutoRotate] = useState(true);
  const labelNodes = useRef(new Map());

  const byId = useMemo(() => Object.fromEntries(cities.map((city) => [city.id, city])), [cities]);

  const componentOf = useMemo(() => {
    const map = new Map();
    components.forEach((group, index) => {
      group.forEach((id) => map.set(id, index + 1));
    });
    return map;
  }, [components]);

  const labels = useMemo(
    () =>
      cities.map((city) => {
        const visual = cityVisualState(city.id);
        return {
          id: city.id,
          name: city.name,
          x: city.x,
          z: city.z,
          state: visual,
          color: CITY_COLORS[visual] ?? CITY_COLORS.default,
          degree: degreeMap.get(city.id) ?? 0,
          componentLabel: `Component ${componentOf.get(city.id) ?? "-"} of ${components.length}`,
        };
      }),
    [cities, cityVisualState, degreeMap, componentOf, components.length]
  );

  const pathPoints = useMemo(() => {
    if (traversal?.kind !== "connection" || !traversal.path || traversal.path.length < 2) return null;
    return traversal.path
      .map((id) => byId[id])
      .filter(Boolean)
      .map((city) => [city.x, 0.34, city.z]);
  }, [traversal, byId]);

  return (
    <div className="absolute inset-0" onPointerDown={() => setAutoRotate(false)}>
      <Canvas
        dpr={[1, 1.8]}
        camera={{ position: [11, 10.2, 13.2], fov: 46 }}
        gl={{ antialias: true }}
        onPointerMissed={() => selectCity(null)}
      >
        <CameraFit />
        <LabelProjector labels={labels} nodes={labelNodes} />
        <SceneColor attach="background" args={["#030712"]} />
        <SceneFog attach="fog" args={["#030712", 17, 42]} />

        <AmbientLight intensity={0.65} color="#93c5fd" />
        <DirectionalLight position={[8, 14, 6]} intensity={1.5} color="#dbeafe" />
        <PointLight position={[0, 8, 0]} intensity={70} distance={26} color="#22d3ee" />
        <PointLight position={[-8, 4.5, -6]} intensity={45} distance={24} color="#a855f7" />

        <CityGround />

        {cities.map((city) => (
          <CityNode
            key={city.id}
            city={city}
            state={cityVisualState(city.id)}
            selected={selectedId === city.id}
            onSelect={selectCity}
            onHover={setHoveredId}
          />
        ))}

        {roads.map((road) => {
          const from = byId[road.a];
          const to = byId[road.b];
          if (!from || !to) return null;
          return <Road key={road.id} from={from} to={to} state={roadVisualState(road)} />;
        })}

        {pathPoints && (
          <PathVehicle
            key={`${traversal.startId}-${traversal.targetId}-${traversal.path.join("-")}`}
            points={pathPoints}
          />
        )}

        <OrbitControls
          makeDefault
          enableDamping
          dampingFactor={0.07}
          autoRotate={autoRotate}
          autoRotateSpeed={0.32}
          minDistance={6}
          maxDistance={26}
          maxPolarAngle={Math.PI * 0.47}
          target={[0, 0.4, 0]}
        />
      </Canvas>

      <CityLabels labels={labels} hoveredId={hoveredId} nodes={labelNodes} />
    </div>
  );
}