function dijkstra(graph, start, end) {
  const distances = Object.fromEntries(
    Object.keys(graph).map((node) => [node, Infinity]),
  );
  const previous = Object.fromEntries(
    Object.keys(graph).map((node) => [node, null]),
  );
  const visited = new Set();
  const steps = [];

  distances[start] = 0;

  while (visited.size < Object.keys(graph).length) {
    let currentNode = null;
    let smallestDistance = Infinity;

    for (const node of Object.keys(graph)) {
      if (!visited.has(node) && distances[node] < smallestDistance) {
        smallestDistance = distances[node];
        currentNode = node;
      }
    }

    if (currentNode === null) {
      break;
    }

    visited.add(currentNode);
    console.log(
      "Visitando:",
      currentNode,
      "Distância:",
      distances[currentNode],
    );

    const step = {
      currentNode,
      currentDistance: distances[currentNode],
      updates: [],
      snapshot: { ...distances },
    };

    for (const { node: neighbor, weight } of graph[currentNode]) {
      if (visited.has(neighbor)) {
        continue;
      }

      const candidateDistance = distances[currentNode] + weight;

      if (candidateDistance < distances[neighbor]) {
        distances[neighbor] = candidateDistance;
        previous[neighbor] = currentNode;
        step.updates.push({
          neighbor,
          weight,
          newDistance: candidateDistance,
        });
      }
    }

    step.snapshot = { ...distances };
    steps.push(step);

    if (currentNode === end) {
      break;
    }
  }

  const path = [];
  let cursor = end;

  if (distances[end] !== Infinity) {
    while (cursor) {
      path.unshift(cursor);
      cursor = previous[cursor];
    }
  }

  return {
    start,
    end,
    distance: distances[end],
    path,
    distances,
    previous,
    steps,
  };
}

export { dijkstra };
