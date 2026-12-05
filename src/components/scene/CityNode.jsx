import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  BoxGeometry,
  CylinderGeometry,
  Edges,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  OctahedronGeometry,
  PointLight,
  RingGeometry,
} from "./r3f";

export const CITY_COLORS = {
  default: "#22d3ee",
  selected: "#facc15",
  visited: "#22c55e",
  path: "#22c55e",
  active: "#a855f7",
  isolated: "#ef4444",
};

function seedRandom(seed) {
  let value = 0;
  for (let i = 0; i < seed.length; i += 1) {
    value = (value * 31 + seed.charCodeAt(i)) % 233280;
  }
  return () => {
    value = (value * 9301 + 49297) % 233280;
    return value / 233280;
  };
}

function makeBuildings(id) {
  const random = seedRandom(id);
  const count = 5 + Math.floor(random() * 3);
  const buildings = [];
  for (let i = 0; i < count; i += 1) {
    const angle = random() * Math.PI * 2;
    const radius = 0.13 + random() * 0.34;
    const width = 0.12 + random() * 0.15;
    const depth = 0.12 + random() * 0.15;
    const height = 0.22 + random() * 0.8;
    buildings.push({
      position: [Math.cos(angle) * radius, 0.12 + height / 2, Math.sin(angle) * radius],
      size: [width, height, depth],
    });
  }
  return buildings;
}

export default function CityNode({ city, state = "default", onSelect, onHover }) {
  const color = CITY_COLORS[state] ?? CITY_COLORS.default;
  const buildings = useMemo(() => makeBuildings(city.id), [city.id]);
  const haloRef = useRef();
  const beaconRef = useRef();
  const liftRef = useRef();
  const seed = city.name.length;

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (haloRef.current) {
      const scale = 1 + Math.sin(t * 1.8 + seed) * 0.05;
      haloRef.current.scale.setScalar(scale);
      haloRef.current.material.opacity = 0.16 + (Math.sin(t * 1.8 + seed) + 1) * 0.09;
    }
    if (beaconRef.current) {
      beaconRef.current.position.y = 1.6 + Math.sin(t * 1.5 + seed) * 0.09;
      beaconRef.current.rotation.y = t * 0.8;
      beaconRef.current.rotation.x = t * 0.35;
    }
    if (liftRef.current) {
      const target = state === "selected" ? 0.08 : 0;
      liftRef.current.position.y += (target - liftRef.current.position.y) * 0.12;
    }
  });

  return (
    <Group
      position={[city.x, 0, city.z]}
      onClick={(event) => {
        event.stopPropagation();
        onSelect?.(city.id);
      }}
      onPointerOver={(event) => {
        event.stopPropagation();
        onHover?.(city.id);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        onHover?.(null);
        document.body.style.cursor = "auto";
      }}
    >
      <Group ref={liftRef}>
        <Mesh position={[0, 0.05, 0]}>
          <CylinderGeometry args={[0.78, 0.88, 0.1, 36]} />
          <MeshStandardMaterial
            color="#0a1728"
            metalness={0.85}
            roughness={0.3}
            emissive={color}
            emissiveIntensity={0.12}
          />
        </Mesh>
        <Mesh position={[0, 0.105, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <RingGeometry args={[0.8, 0.88, 56]} />
          <MeshBasicMaterial color={color} transparent opacity={0.95} side={THREE.DoubleSide} />
        </Mesh>
        <Mesh ref={haloRef} position={[0, 0.075, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <RingGeometry args={[0.92, 1.05, 56]} />
          <MeshBasicMaterial color={color} transparent opacity={0.22} side={THREE.DoubleSide} />
        </Mesh>

        {buildings.map((building, index) => (
          <Mesh key={index} position={building.position}>
            <BoxGeometry args={building.size} />
            <MeshStandardMaterial
              color="#112239"
              metalness={0.7}
              roughness={0.42}
              emissive={color}
              emissiveIntensity={0.09}
            />
            <Edges threshold={15} color={color} />
          </Mesh>
        ))}

        <Mesh ref={beaconRef} position={[0, 1.6, 0]}>
          <OctahedronGeometry args={[0.095]} />
          <MeshBasicMaterial color={color} />
        </Mesh>
        <PointLight position={[0, 0.75, 0]} color={color} intensity={2.4} distance={3.4} />
      </Group>
    </Group>
  );
}