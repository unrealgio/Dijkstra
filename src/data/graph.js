const vertices = [
  "UnP SF",
  "Petrobras SF",
  "Midway",
  "Unimed AB",
  "UFRN",
  "VD",
  "Festa do Boi",
  "Nordestão SF",
  "Natal Shopping",
  "Havan",
];

// Grafo não direcionado e ponderado por distância aproximada em km.
const edges = [
  { from: "Midway", to: "UnP SF", weight: 1.3 },
  { from: "Midway", to: "Unimed AB", weight: 1.8 },
  { from: "Midway", to: "Petrobras SF", weight: 2.0 },
  { from: "Midway", to: "Natal Shopping", weight: 1.9 },
  { from: "UnP SF", to: "Petrobras SF", weight: 0.7 },
  { from: "UnP SF", to: "Nordestão SF", weight: 1.4 },
  { from: "UnP SF", to: "Unimed AB", weight: 0.8 },
  { from: "Petrobras SF", to: "Nordestão SF", weight: 0.6 },
  { from: "Petrobras SF", to: "VD", weight: 2.2 },
  { from: "Nordestão SF", to: "VD", weight: 1.2 },
  { from: "Nordestão SF", to: "UFRN", weight: 2.3 },
  { from: "Unimed AB", to: "UFRN", weight: 1.7 },
  { from: "Unimed AB", to: "Natal Shopping", weight: 1.9 },
  { from: "Natal Shopping", to: "Havan", weight: 1.4 },
  { from: "Natal Shopping", to: "VD", weight: 2.4 },
  { from: "Natal Shopping", to: "UFRN", weight: 2.6 },
  { from: "Havan", to: "Festa do Boi", weight: 10.8 },
  { from: "Havan", to: "VD", weight: 10.4 },
  { from: "VD", to: "UFRN", weight: 1.0 },
  { from: "VD", to: "Festa do Boi", weight: 9.9 },
  { from: "UFRN", to: "Festa do Boi", weight: 11.7 },
  { from: "Nordestão SF", to: "Festa do Boi", weight: 12.4 },
];

function buildAdjacencyList(nodes, weightedEdges) {
  const graph = Object.fromEntries(nodes.map((node) => [node, []]));

  for (const { from, to, weight } of weightedEdges) {
    graph[from].push({ node: to, weight });
    graph[to].push({ node: from, weight });
  }

  return graph;
}

const graph = buildAdjacencyList(vertices, edges);

export { vertices, edges, graph, buildAdjacencyList };
