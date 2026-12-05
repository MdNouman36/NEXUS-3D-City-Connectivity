import * as THREE from "three";
import {
  CircleGeometry,
  Grid,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  RingGeometry,
} from "./r3f";

export default function CityGround() {
  return (
    <Group>
      <Mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.03, 0]}>
        <CircleGeometry args={[11, 72]} />
        <MeshStandardMaterial color="#050b18" metalness={0.45} roughness={0.85} />
      </Mesh>
      <Grid
        position={[0, 0.004, 0]}
        args={[34, 34]}
        cellSize={0.6}
        cellThickness={0.5}
        cellColor="#0b3145"
        sectionSize={3}
        sectionThickness={1}
        sectionColor="#0e7490"
        fadeDistance={36}
        fadeStrength={1.5}
        infiniteGrid
      />
      <Mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]}>
        <RingGeometry args={[7.15, 7.24, 120]} />
        <MeshBasicMaterial color="#0891b2" transparent opacity={0.5} side={THREE.DoubleSide} />
      </Mesh>
      <Mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]}>
        <RingGeometry args={[4.1, 4.14, 120]} />
        <MeshBasicMaterial color="#1e3a5f" transparent opacity={0.6} side={THREE.DoubleSide} />
      </Mesh>
    </Group>
  );
}