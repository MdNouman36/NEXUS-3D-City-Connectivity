// Pure graph logic for the city connectivity simulator.
// Undirected, unweighted graph stored as { cities: [{ id, name, x, z }], roads: [{ id, a, b }] }

export const SAMPLE_CITIES = [
  { id: "blr", name: "Bangalore", x: 0.4, z: 1.6 },
  { id: "mys", name: "Mysore", x: -2.1, z: 2.9 },
  { id: "chn", name: "Chennai", x: 2.9, z: 0.4 },
  { id: "hyd", name: "Hyderabad", x: 1.6, z: -1.6 },
  { id: "mng", name: "Mangalore", x: -3.0, z: 0.9 },
  { id: "koc", name: "Kochi", x: -3.6, z: 3.6 },
  { id: "mum", name: "Mumbai", x: -3.7, z: -2.5 },
  { id: "pun", name: "Pune", x: -1.6, z: -3.7 },
];

export const SAMPLE_ROADS = [
  { id: "r1", a: "blr", b: "mys" },
  { id: "r2", a: "blr", b: "chn" },
  { id: "r3", a: "blr", b: "hyd" },
  { id: "r4", a: "mys", b: "mng" },
  { id: "r5", a: "mng", b: "koc" },
  { id: "r6", a: "hyd", b: "chn" },
  { id: "r7", a: "mum", b: "pun" },
];

export function uid() {
  return Math.random().toString(36).slice(2, 9);
}

export function buildAdjacency(cities, roads) {
  const map = new Map();
  cities.forEach((c) => map.set(c.id, []));
  roads.forEach((r) => {
    if (!map.has(r.a) || !map.has(r.b)) return;
    if (!map.get(r.a).includes(r.b)) map.get(r.a).push(r.b);
    if (!map.get(r.b).includes(r.a)) map.get(r.b).push(r.a);
  });
  return map;
}

export function adjacencyList(cities, adjacency) {
  return cities.map((city) => ({
    city,
    neighbours: (adjacency.get(city.id) || [])
      .map((id) => cities.find((c) => c.id === id))
      .filter(Boolean),
  }));
}

export function buildMatrix(cities, adjacency) {
  return cities.map((row) =>
    cities.map((col) => (row.id === col.id ? 0 : adjacency.get(row.id)?.includes(col.id) ? 1 : 0))
  );
}

export function degrees(adjacency) {
  const map = new Map();
  adjacency.forEach((neighbours, id) => map.set(id, neighbours.length));
  return map;
}

/**
 * Breadth-first traversal recorded as a list of display steps.
 * Each step: { current, queue, visited, order, edge, phase, text }
 */
export function bfsTrace(startId, adjacency, options = {}) {
  const { targetId = null, nameOf = (id) => id } = options;
  const steps = [];
  const order = [];
  const visited = new Set();
  const parents = new Map();

  if (!startId || !adjacency.has(startId)) {
    return { steps, order, visited: [], parents };
  }

  const queue = [startId];
  visited.add(startId);
  steps.push({
    current: startId,
    queue: [...queue],
    visited: [...visited],
    order: [...order],
    edge: null,
    phase: "init",
    text: `Enqueue ${nameOf(startId)} and mark it visited.`,
  });

  while (queue.length) {
    const current = queue.shift();
    order.push(current);
    steps.push({
      current,
      queue: [...queue],
      visited: [...visited],
      order: [...order],
      edge: null,
      phase: "dequeue",
      text: `Dequeue ${nameOf(current)}. Scan its roads for unvisited cities.`,
    });

    if (targetId && current === targetId) {
      steps.push({
        current,
        queue: [...queue],
        visited: [...visited],
        order: [...order],
        edge: null,
        phase: "found",
        text: `Destination ${nameOf(targetId)} reached. Rebuild the path using parent pointers.`,
      });
      break;
    }

    for (const next of adjacency.get(current) || []) {
      if (visited.has(next)) continue;
      visited.add(next);
      parents.set(next, current);
      queue.push(next);
      steps.push({
        current,
        queue: [...queue],
        visited: [...visited],
        order: [...order],
        edge: [current, next],
        phase: "discover",
        text: `Road ${nameOf(current)} → ${nameOf(next)} discovered. Enqueue ${nameOf(next)}.`,
      });
    }
  }

  const last = steps[steps.length - 1];
  if (!last || last.phase !== "found") {
    steps.push({
      current: null,
      queue: [],
      visited: [...visited],
      order: [...order],
      edge: null,
      phase: "done",
      text: `Queue empty. Traversal complete — ${visited.size} city(s) reached.`,
    });
  }

  return { steps, order, visited: [...visited], parents };
}

export function findPath(startId, endId, adjacency, nameOf) {
  const trace = bfsTrace(startId, adjacency, { targetId: endId, nameOf });
  if (!startId || !endId || !trace.visited.includes(endId)) {
    return { connected: false, path: [], steps: trace.steps, order: trace.order };
  }
  const path = [];
  let cursor = endId;
  let guard = 0;
  while (cursor && guard < 200) {
    path.unshift(cursor);
    cursor = trace.parents.get(cursor);
    guard += 1;
  }
  return { connected: true, path, steps: trace.steps, order: trace.order };
}

export function countComponents(cities, adjacency) {
  const seen = new Set();
  const groups = [];
  cities.forEach((city) => {
    if (seen.has(city.id)) return;
    const group = [];
    const queue = [city.id];
    seen.add(city.id);
    while (queue.length) {
      const current = queue.shift();
      group.push(current);
      (adjacency.get(current) || []).forEach((next) => {
        if (seen.has(next)) return;
        seen.add(next);
        queue.push(next);
      });
    }
    groups.push(group);
  });
  return groups;
}

export function nextPosition(cities) {
  const index = cities.length;
  const angle = index * 2.399963;
  const radius = 5.2 + (index % 3) * 0.55;
  return {
    x: Number((Math.cos(angle) * radius).toFixed(2)),
    z: Number((Math.sin(angle) * radius).toFixed(2)),
  };
}

export function networkStatus(componentCount) {
  if (componentCount === 0) return "Empty";
  if (componentCount === 1) return "Connected";
  return "Fragmented";
}