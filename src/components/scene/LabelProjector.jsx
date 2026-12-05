import { useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const LABEL_HEIGHT = 2.15;

// Projects every city label anchor to screen space and moves its DOM node.
export default function LabelProjector({ labels, nodes }) {
  const { camera, size } = useThree();
  const point = useMemo(() => new THREE.Vector3(), []);

  useFrame(() => {
    labels.forEach((label) => {
      const el = nodes.current.get(label.id);
      if (!el) return;

      point.set(label.x, LABEL_HEIGHT, label.z).project(camera);
      const inFront = point.z < 1;
      el.style.opacity = inFront ? "1" : "0";
      if (!inFront) return;

      const x = (point.x * 0.5 + 0.5) * size.width;
      const y = (-point.y * 0.5 + 0.5) * size.height;
      el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      el.style.zIndex = String(Math.round((1 - point.z) * 500));
    });
  });

  return null;
}