import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Group, Mesh, MeshBasicMaterial, SphereGeometry } from "./r3f";

const ROAD_STYLES = {
  idle: { color: "#1f9d6b", opacity: 0.42, radius: 0.022 },
  highlight: { color: "#34d399", opacity: 0.95, radius: 0.03 },
  traverse: { color: "#a855f7", opacity: 1, radius: 0.038 },
  path: { color: "#22c55e", opacity: 1, radius: 0.042 },
};

function Photon({ curve, color, offset, speed }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = (clock.elapsedTime * speed + offset) % 1;
    ref.current.position.copy(curve.getPointAt(t));
  });
  return (
    <Group ref={ref}>
      <Mesh>
        <SphereGeometry args={[0.042, 10, 10]} />
        <MeshBasicMaterial color={color} />
      </Mesh>
      <Mesh scale={2.6}>
        <SphereGeometry args={[0.042, 8, 8]} />
        <MeshBasicMaterial color={color} transparent opacity={0.16} />
      </Mesh>
    </Group>
  );
}

export default function Road({ from, to, state = "idle" }) {
  const style = ROAD_STYLES[state] ?? ROAD_STYLES.idle;

  const curve = useMemo(() => {
    const start = new THREE.Vector3(from.x, 0.17, from.z);
    const end = new THREE.Vector3(to.x, 0.17, to.z);
    const distance = start.distanceTo(end);
    const middle = start.clone().add(end).multiplyScalar(0.5);
    middle.y += 0.28 + distance * 0.05;
    return new THREE.QuadraticBezierCurve3(start, middle, end);
  }, [from.x, from.z, to.x, to.z]);

  const geometry = useMemo(
    () => new THREE.TubeGeometry(curve, 44, style.radius, 6, false),
    [curve, style.radius]
  );

  const seed = (from.id.charCodeAt(0) + to.id.charCodeAt(0)) % 7;

  return (
    <Group>
      <Mesh geometry={geometry}>
        <MeshBasicMaterial color={style.color} transparent opacity={style.opacity} />
      </Mesh>
      <Photon curve={curve} color={style.color} offset={seed / 7} speed={0.075} />
      {state !== "idle" && (
        <Photon curve={curve} color={style.color} offset={(seed / 7 + 0.5) % 1} speed={0.11} />
      )}
    </Group>
  );
}