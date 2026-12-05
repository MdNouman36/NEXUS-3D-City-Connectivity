import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import {
  SAMPLE_CITIES,
  SAMPLE_ROADS,
  bfsTrace,
  buildAdjacency,
  countComponents,
  degrees,
  findPath,
  networkStatus,
  nextPosition,
  uid,
} from "@/lib/graph";

const SimulatorContext = createContext(null);

export const useSimulator = () => useContext(SimulatorContext);

const cloneSample = () => ({
  cities: SAMPLE_CITIES.map((city) => ({ ...city })),
  roads: SAMPLE_ROADS.map((road) => ({ ...road })),
});

export function SimulatorProvider({ children }) {
  const [graph, setGraph] = useState(cloneSample);
  const [selectedId, setSelectedId] = useState(null);
  const [hoveredId, setHoveredId] = useState(null);
  const [traversal, setTraversal] = useState(null);
  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  const { cities, roads } = graph;

  const adjacency = useMemo(() => buildAdjacency(cities, roads), [cities, roads]);
  const components = useMemo(() => countComponents(cities, adjacency), [cities, adjacency]);
  const degreeMap = useMemo(() => degrees(adjacency), [adjacency]);

  const nameOf = useCallback(
    (id) => cities.find((city) => city.id === id)?.name ?? id,
    [cities]
  );

  const selectedCity = useMemo(
    () => cities.find((city) => city.id === selectedId) ?? null,
    [cities, selectedId]
  );

  const currentStep = useMemo(() => {
    if (!traversal) return null;
    return traversal.steps[Math.min(stepIndex, traversal.steps.length - 1)] ?? null;
  }, [traversal, stepIndex]);

  const clearTraversal = useCallback(() => {
    setTraversal(null);
    setStepIndex(0);
    setPlaying(false);
  }, []);

  // Playback ticker: advances one recorded BFS step at a time.
  useEffect(() => {
    if (!playing || !traversal) return undefined;
    const total = traversal.steps.length;
    if (stepIndex >= total - 1) {
      setPlaying(false);
      return undefined;
    }
    const timer = setTimeout(() => {
      setStepIndex((index) => Math.min(index + 1, total - 1));
    }, 900 / speed);
    return () => clearTimeout(timer);
  }, [playing, traversal, stepIndex, speed]);

  const selectCity = useCallback((id) => {
    setSelectedId((current) => (current === id ? null : id));
  }, []);

  const addCity = useCallback(
    (rawName) => {
      const name = rawName.trim();
      if (!name) {
        toast.error("Enter a city name first.");
        return false;
      }
      if (cities.some((city) => city.name.toLowerCase() === name.toLowerCase())) {
        toast.error(`"${name}" already exists in the network.`);
        return false;
      }
      const position = nextPosition(cities);
      setGraph((prev) => ({
        ...prev,
        cities: [...prev.cities, { id: uid(), name, ...position }],
      }));
      toast.success(`${name} added to the city network.`);
      return true;
    },
    [cities]
  );

  const removeCity = useCallback(
    (id) => {
      const city = cities.find((item) => item.id === id);
      if (!city) return;
      setGraph((prev) => ({
        cities: prev.cities.filter((item) => item.id !== id),
        roads: prev.roads.filter((road) => road.a !== id && road.b !== id),
      }));
      if (selectedId === id) setSelectedId(null);
      if (traversal) clearTraversal();
      toast.success(`${city.name} and its roads removed.`);
    },
    [cities, selectedId, traversal, clearTraversal]
  );

  const addRoad = useCallback(
    (a, b) => {
      if (!a || !b) {
        toast.error("Select both cities to build a road.");
        return false;
      }
      if (a === b) {
        toast.error("A city cannot be connected to itself.");
        return false;
      }
      const exists = roads.some(
        (road) => (road.a === a && road.b === b) || (road.a === b && road.b === a)
      );
      if (exists) {
        toast.error(`${nameOf(a)} and ${nameOf(b)} are already linked.`);
        return false;
      }
      setGraph((prev) => ({ ...prev, roads: [...prev.roads, { id: uid(), a, b }] }));
      toast.success(`Road created: ${nameOf(a)} — ${nameOf(b)}.`);
      return true;
    },
    [roads, nameOf]
  );

  const removeRoad = useCallback(
    (roadId) => {
      const road = roads.find((item) => item.id === roadId);
      if (!road) return;
      setGraph((prev) => ({ ...prev, roads: prev.roads.filter((item) => item.id !== roadId) }));
      if (traversal) clearTraversal();
      toast.success(`Road removed: ${nameOf(road.a)} — ${nameOf(road.b)}.`);
    },
    [roads, nameOf, traversal, clearTraversal]
  );

  const resetSample = useCallback(() => {
    setGraph(cloneSample());
    setSelectedId(null);
    clearTraversal();
    toast.success("Sample city network restored.");
  }, [clearTraversal]);

  const clearNetwork = useCallback(() => {
    setGraph({ cities: [], roads: [] });
    setSelectedId(null);
    clearTraversal();
    toast.success("City network cleared.");
  }, [clearTraversal]);

  const runReachability = useCallback(
    (startId) => {
      if (!startId) {
        toast.error("Choose a starting city first.");
        return;
      }
      const trace = bfsTrace(startId, adjacency, { nameOf });
      setTraversal({
        kind: "reachability",
        startId,
        targetId: null,
        steps: trace.steps,
        order: trace.order,
        visited: trace.visited,
        path: null,
        connected: null,
      });
      setStepIndex(0);
      setPlaying(true);
      toast.success(`BFS started from ${nameOf(startId)}.`);
    },
    [adjacency, nameOf]
  );

  const checkConnection = useCallback(
    (a, b) => {
      if (!a || !b) {
        toast.error("Select both a source and a destination city.");
        return;
      }
      if (a === b) {
        toast.error("Source and destination must be different cities.");
        return;
      }
      const result = findPath(a, b, adjacency, nameOf);
      setTraversal({
        kind: "connection",
        startId: a,
        targetId: b,
        steps: result.steps,
        order: result.order,
        visited: result.connected ? result.path : [],
        path: result.path,
        connected: result.connected,
      });
      setStepIndex(0);
      setPlaying(true);
      if (result.connected) {
        toast.success(`${nameOf(a)} and ${nameOf(b)} are connected by road.`);
      } else {
        toast.error(`No road path exists between ${nameOf(a)} and ${nameOf(b)}.`);
      }
    },
    [adjacency, nameOf]
  );

  const play = useCallback(() => {
    if (!traversal) {
      toast.error("Run a reachability analysis or connection check first.");
      return;
    }
    if (stepIndex >= traversal.steps.length - 1) setStepIndex(0);
    setPlaying(true);
  }, [traversal, stepIndex]);

  const pause = useCallback(() => setPlaying(false), []);

  const nextStep = useCallback(() => {
    if (!traversal) return;
    setPlaying(false);
    setStepIndex((index) => Math.min(index + 1, traversal.steps.length - 1));
  }, [traversal]);

  const prevStep = useCallback(() => {
    if (!traversal) return;
    setPlaying(false);
    setStepIndex((index) => Math.max(index - 1, 0));
  }, [traversal]);

  const resetPlayback = useCallback(() => {
    setPlaying(false);
    setStepIndex(0);
  }, []);

  const cityVisualState = useCallback(
    (id) => {
      const step = currentStep;
      if (step) {
        if (step.current === id) return "active";
        if (id === selectedId) return "selected";
        if (traversal?.kind === "connection" && traversal.path?.includes(id)) return "path";
        if (step.visited?.includes(id)) return "visited";
      }
      if (id === selectedId) return "selected";
      if ((degreeMap.get(id) ?? 0) === 0) return "isolated";
      return "default";
    },
    [currentStep, traversal, selectedId, degreeMap]
  );

  const roadVisualState = useCallback(
    (road) => {
      if (traversal?.kind === "connection" && traversal.path?.length > 1) {
        for (let i = 0; i < traversal.path.length - 1; i += 1) {
          const a = traversal.path[i];
          const b = traversal.path[i + 1];
          if ((road.a === a && road.b === b) || (road.a === b && road.b === a)) return "path";
        }
      }
      if (currentStep?.edge) {
        const [u, v] = currentStep.edge;
        if ((road.a === u && road.b === v) || (road.a === v && road.b === u)) return "traverse";
      }
      if (selectedId && (road.a === selectedId || road.b === selectedId)) return "highlight";
      return "idle";
    },
    [traversal, currentStep, selectedId]
  );

  const stats = useMemo(
    () => ({
      cityCount: cities.length,
      roadCount: roads.length,
      componentCount: components.length,
      status: networkStatus(components.length),
    }),
    [cities.length, roads.length, components.length]
  );

  const value = {
    cities,
    roads,
    adjacency,
    components,
    degreeMap,
    stats,
    selectedId,
    selectedCity,
    hoveredId,
    setHoveredId,
    selectCity,
    addCity,
    removeCity,
    addRoad,
    removeRoad,
    resetSample,
    clearNetwork,
    traversal,
    currentStep,
    stepIndex,
    playing,
    speed,
    setSpeed,
    runReachability,
    checkConnection,
    play,
    pause,
    nextStep,
    prevStep,
    resetPlayback,
    cityVisualState,
    roadVisualState,
    nameOf,
  };

  return <SimulatorContext.Provider value={value}>{children}</SimulatorContext.Provider>;
}