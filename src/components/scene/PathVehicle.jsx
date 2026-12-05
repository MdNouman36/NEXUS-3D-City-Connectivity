import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { CapsuleGeometry, Group, Mesh, MeshBasicMaterial, PointLight, SphereGeometry } from "./r3f";

const DURATION = 3.8;

export default function PathVehicle({ points }) {
  const headRef = useRef();
  const trailRefs = useRef([]);

  const curve = useMemo(() => {
    const vectors = points.map((point) => new THREE.Vector3(point[0], point[1] + 0.18, point[2]));
    if (vectors.length < 2) return null;
    return new THREE.CatmullRomCurve3(vectors, false, "catmullrom", 0.4);
  }, [points]);

  useFrame(({ clock }) => {
    if (!curve || !headRef.current) return;
    const progress = (clock.elapsedTime % DURATION) / DURATION;
    headRef.current.position.copy(curve.getPointAt(Math.min(progress, 1)));
    trailRefs.current.forEach((node, index) => {
      if (!node) return;
      const lag = Math.max(progress - (index + 1) * 0.022, 0);
      node.position.copy(curve.getPointAt(lag));
      node.material.opacity = Math.max(0.5 - index * 0.09, 0.05);
    });
  });

  if (!curve) return null;

  return (
    <Group>
      <Group ref={headRef}>
        <Mesh>
          <CapsuleGeometry args={[0.055, 0.14, 6, 12]} />
          <MeshBasicMaterial color="#eafffb" />
        </Mesh>
        <Mesh scale={2.8}>
          <SphereGeometry args={[0.075, 10, 10]} />
          <MeshBasicMaterial color="#22c55e" transparent opacity={0.28} />
        </Mesh>
        <PointLight color="#34d399" intensity={3} distance={2.4} />
      </Group>
      {[0, 1, 2, 3, 4].map((index) => (
        <Mesh
          key={index}
          ref={(node) => {
            trailRefs.current[index] = node;
          }}
        >
          <SphereGeometry args={[0.04 - index * 0.004, 8, 8]} />
          <MeshBasicMaterial color="#34d399" transparent opacity={0.5} />
        </Mesh>
      ))}
    </Group>
  );
}