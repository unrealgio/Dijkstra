function dijkstra(graph, start, end) {
  // inicializa as distancias dos vertices como infinito
  const distances = Object.fromEntries(
    Object.keys(graph).map((node) => [node, Infinity])
  );

  // armazena o vértice anterior para cada vértice
  const previous = Object.fromEntries(
    Object.keys(graph).map((node) => [node, null])
  );

  const visited = new Set();

  const steps = [];

  distances[start] = 0;

  // laço principal que executa enquanto ainda existem vertices que não foram visitados 
  while (visited.size < Object.keys(graph).length) {
    let currentNode = null;
    let smallestDistance = Infinity;

    // procurar o vértice não visitado com a menor distância
    for (const node of Object.keys(graph)) {
      if (!visited.has(node) && distances[node] < smallestDistance) {
        smallestDistance = distances[node];
        currentNode = node;
      }
    }

    // aqui encerramos o loop se não houver mais vértices para acessar
    if (currentNode === null) {
      break;
    }

    // Marca o vértice atual como visitado
    visited.add(currentNode);

    console.log(
      "Visitando:",
      currentNode,
      "Distância:",
      distances[currentNode]
    );


    const step = {
      currentNode,
      currentDistance: distances[currentNode],
      updates: [],
      snapshot: { ...distances },
    };

    // percorre os vizinhos do vértice atual
    for (const { node: neighbor, weight } of graph[currentNode]) {
      if (visited.has(neighbor)) {
        continue;
      }

      //  faz o cálculo da distância para o vizinho
      const candidateDistance =
        distances[currentNode] + weight;

      // atualiza a distancia com a distancia melhor encontrada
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

    // salva o estado atual das distâncias
    step.snapshot = { ...distances };
    steps.push(step);

    // para ao encontrar o vértice de destino
    if (currentNode === end) {
      break;
    }
  }

  // reconstrói o caminho do vértice de destino para o vértice de origem
  const path = [];
  let cursor = end;

  if (distances[end] !== Infinity) {
    while (cursor) {
      path.unshift(cursor);
      cursor = previous[cursor];
    }
  }

  // aqui temos o retorno do resultado final do algoritmo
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