import { createElement } from "react";
import {
  Edges as DreiEdges,
  Grid as DreiGrid,
  Html as DreiHtml,
  OrbitControls as DreiOrbitControls,
} from "@react-three/drei";

// The Base44 live preview instruments every JSX element with data-* attributes.
// React Three Fiber reads a dashed prop name as a nested property chain, so those
// attributes throw on three.js objects. These wrappers drop them before the real
// element is created. Production builds are never instrumented, so this is inert.
const strip = (props) => {
  const clean = {};
  for (const key in props) {
    if (key.startsWith("data-")) continue;
    clean[key] = props[key];
  }
  return clean;
};

const host = (type) => {
  const Host = (props) => createElement(type, strip(props));
  Host.displayName = `Scene.${type}`;
  return Host;
};

const wrap = (Component, name) => {
  const Wrapped = (props) => createElement(Component, strip(props));
  Wrapped.displayName = `Scene.${name}`;
  return Wrapped;
};

export const Group = host("group");
export const Mesh = host("mesh");

export const BoxGeometry = host("boxGeometry");
export const SphereGeometry = host("sphereGeometry");
export const CylinderGeometry = host("cylinderGeometry");
export const RingGeometry = host("ringGeometry");
export const CircleGeometry = host("circleGeometry");
export const OctahedronGeometry = host("octahedronGeometry");
export const CapsuleGeometry = host("capsuleGeometry");

export const MeshStandardMaterial = host("meshStandardMaterial");
export const MeshBasicMaterial = host("meshBasicMaterial");

export const AmbientLight = host("ambientLight");
export const DirectionalLight = host("directionalLight");
export const PointLight = host("pointLight");

export const SceneColor = host("color");
export const SceneFog = host("fog");

export const Html = wrap(DreiHtml, "Html");
export const Edges = wrap(DreiEdges, "Edges");
export const Grid = wrap(DreiGrid, "Grid");
export const OrbitControls = wrap(DreiOrbitControls, "OrbitControls");