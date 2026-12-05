# NEXUS 3D - City Connectivity Analysis

An interactive 3D city connectivity simulator that demonstrates graph data structures and graph traversal algorithms through a visual smart-city environment.

## 🌆 Overview

NEXUS 3D represents a city network as an undirected, unweighted graph.

- **Vertices (Nodes):** Represent cities.
- **Edges (Connections):** Represent roads connecting cities.

Users can create cities, establish road connections, explore network connectivity, and visualize graph traversal in an interactive 3D environment.

## ✨ Features

- Interactive 3D city visualization.
- Create and remove cities dynamically.
- Add and remove road connections.
- Visualize city connectivity.
- Breadth-First Search (BFS) traversal.
- Step-by-step traversal with queue and visited-node tracking.
- Adjacency list and adjacency matrix visualization.
- Check connectivity and discover paths between cities.
- Sample city network and reset functionality.

## 🧠 Data Structures and Algorithms

| Concept | Application |
|---|---|
| Graph | Represents the city network |
| Vertices | Individual cities |
| Edges | Roads between cities |
| Adjacency List | Stores connected cities |
| Adjacency Matrix | Represents connections between every pair of cities |
| BFS | Explores reachable cities level by level |
| Queue | Manages BFS traversal order |
| Visited Array | Prevents revisiting cities |

### BFS Complexity

For an adjacency-list representation:

- **Time Complexity:** O(V + E)
- **Space Complexity:** O(V)

Where V represents vertices and E represents edges.

## 🛠️ Technology Stack

- React 19
- JavaScript
- Vite
- Three.js
- React Three Fiber
- React Three Drei
- Tailwind CSS
- Lucide Icons

## 🚀 Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/MdNouman36/NEXUS-3D-City-Connectivity.git
   ```

2. Navigate to the project directory:

   ```bash
   cd NEXUS-3D-City-Connectivity
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in your terminal.

### Production Build

```bash
npm run build
```

## 🌐 Live Demo

[Explore NEXUS 3D](https://accurate-city-link-pulse.base44.app)

## 🎯 Project Objective

The objective of NEXUS 3D is to make graph data structures easier to understand by transforming theoretical concepts into an interactive visual simulation of city networks and their connectivity.

## 👨‍💻 Author

**Mohammed Nouman MN**

Computer Science and Engineering - Artificial Intelligence and Machine Learning

GitHub: [@MdNouman36](https://github.com/MdNouman36)

---

*Built as an academic project to explore graph theory, connectivity analysis, and interactive 3D visualization.*
