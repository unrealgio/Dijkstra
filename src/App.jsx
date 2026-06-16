import { useEffect, useMemo, useState } from "react";
import { dijkstra } from "./algorithms/dijkstra.js";
import { edges, graph, vertices } from "./data/graph.js";

const positions = {
  Midway: { x: 24, y: 56 },
  "UnP SF": { x: 32, y: 38 },
  "Unimed AB": { x: 45, y: 26 },
  "Petrobras SF": { x: 31, y: 76 },
  "Nordestão SF": { x: 48, y: 63 },
  "VD": { x: 72, y: 16 },
  UFRN: { x: 79, y: 24 },
  "Festa do Boi": { x: 90, y: 88 },
  "Natal Shopping": { x: 60, y: 16 },
  Havan: { x: 86, y: 60 },
};

function buildPathEdgeSet(path) {
  const pathEdges = new Set();

  for (let index = 0; index < path.length - 1; index += 1) {
    const a = path[index];
    const b = path[index + 1];
    pathEdges.add([a, b].sort().join("::"));
  }

  return pathEdges;
}

function buildVisitedNodeSet(steps, stepIndex) {
  const visitedNodes = new Set();

  for (let index = 0; index <= stepIndex && index < steps.length; index += 1) {
    visitedNodes.add(steps[index].currentNode);
  }

  return visitedNodes;
}

function getEdgeGeometry(from, to, edgeKey) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const distance = Math.sqrt(dx * dx + dy * dy) || 1;
  const midpointX = (from.x + to.x) / 2;
  const midpointY = (from.y + to.y) / 2;
  const perpendicularX = -dy / distance;
  const perpendicularY = dx / distance;

  let hash = 0;

  for (const character of edgeKey) {
    hash = (hash * 31 + character.charCodeAt(0)) >>> 0;
  }

  const direction = hash % 2 === 0 ? 1 : -1;
  const bend = 4 + (hash % 5);
  const controlX = midpointX + perpendicularX * bend * direction;
  const controlY = midpointY + perpendicularY * bend * direction;
  const labelX = (from.x + 2 * controlX + to.x) / 4;
  const labelY = (from.y + 2 * controlY + to.y) / 4;

  return {
    pathD: `M ${from.x} ${from.y} Q ${controlX} ${controlY} ${to.x} ${to.y}`,
    labelX,
    labelY,
  };
}

function App() {
  const [start, setStart] = useState("Midway");
  const [end, setEnd] = useState("Festa do Boi");
  const [isRunning, setIsRunning] = useState(false);
  const [activeStepIndex, setActiveStepIndex] = useState(-1);

  const defaultStart = "Midway";
  const defaultEnd = "Festa do Boi";

  const result = useMemo(() => dijkstra(graph, start, end), [start, end]);
  const highlightedPathEdges = useMemo(
    () => buildPathEdgeSet(result.path),
    [result.path],
  );
  const visibleSteps = useMemo(() => {
    if (activeStepIndex < 0) {
      return [];
    }

    return result.steps.slice(0, activeStepIndex + 1);
  }, [activeStepIndex, result.steps]);
  const visitedNodes = useMemo(
    () => buildVisitedNodeSet(result.steps, activeStepIndex),
    [activeStepIndex, result.steps],
  );

  useEffect(() => {
    setIsRunning(false);
    setActiveStepIndex(-1);
  }, [start, end]);

  useEffect(() => {
    if (!isRunning) {
      return undefined;
    }

    if (!result.steps.length) {
      setIsRunning(false);
      return undefined;
    }

    let timeoutId = null;

    const advance = () => {
      setActiveStepIndex((currentIndex) => {
        const nextIndex = currentIndex + 1;

        if (nextIndex >= result.steps.length) {
          setIsRunning(false);
          return result.steps.length - 1;
        }

        timeoutId = window.setTimeout(advance, 850);
        return nextIndex;
      });
    };

    setActiveStepIndex(0);
    timeoutId = window.setTimeout(advance, 850);

    return () => {
      if (timeoutId !== null) {
        window.clearTimeout(timeoutId);
      }
    };
  }, [isRunning, result.steps]);

  const currentStep =
    activeStepIndex >= 0 ? result.steps[activeStepIndex] : null;

  const routeSummary = result.path.length
    ? result.path.join(" → ")
    : "Nenhum caminho encontrado";
  const stepCount = result.steps.length;
  const progressPercent =
    stepCount === 0 || activeStepIndex < 0
      ? 0
      : Math.min(100, ((activeStepIndex + 1) / stepCount) * 100);

  function handleRunVisualization() {
    if (!result.steps.length) {
      return;
    }

    setActiveStepIndex(-1);
    setIsRunning(true);
  }

  function handleSwapRoute() {
    setStart(end);
    setEnd(start);
  }

  function handleResetRoute() {
    setStart(defaultStart);
    setEnd(defaultEnd);
    setIsRunning(false);
    setActiveStepIndex(-1);
  }

  return (
    <div className="app-shell">
      <div className="ambient ambient-left" />
      <div className="ambient ambient-right" />

      <header className="hero card">
        <div>
          <p className="eyebrow">Matemática Computacional Aplicada</p>
          <h1>GPS com Algoritmo de Dijkstra</h1>
          <p className="lead">
            Aqui iremos apresentar um algoritmo de roteamento baseado no
            Dijkstra, utilizando um grafo ponderado que representa pontos
            específicos em Natal/RN. O algoritmo irá calcular o caminho mais
            curto entre dois pontos selecionados, considerando as distâncias
            como pesos das arestas. Os valores e as posições dos vértices são fictícios e utilizados apenas com a intenção de demonstrar o funcionamento do algoritmo em um cenário urbano simplificado.
          </p>
        </div>

        <div className="hero-stats">
          <div>
            <span>Vértices</span>
            <strong>{vertices.length}</strong>
          </div>
          <div>
            <span>Arestas</span>
            <strong>{edges.length}</strong>
          </div>
          <div>
            <span>Custo final</span>
            <strong>
              {Number.isFinite(result.distance)
                ? `${result.distance.toFixed(1)} km`
                : "-"}
            </strong>
          </div>
        </div>
      </header>

      <main className="layout">
        <section className="card controls-card">
          <div className="section-title">
            <h2>Selecionar rota</h2>
            <p>Escolha a origem e o destino nos menus abaixo.</p>
          </div>

          <div className="route-field">
            <div className="route-field-head">
              <span>Origem</span>
            </div>
            <select
              className="route-select"
              value={start}
              onChange={(event) => setStart(event.target.value)}
              aria-label="Escolha a origem"
            >
              {vertices.map((vertex) => (
                <option key={vertex} value={vertex}>
                  {vertex}
                </option>
              ))}
            </select>
          </div>

          <div className="route-field">
            <div className="route-field-head">
              <span>Destino</span>
            </div>
            <select
              className="route-select"
              value={end}
              onChange={(event) => setEnd(event.target.value)}
              aria-label="Escolha o destino"
            >
              {vertices.map((vertex) => (
                <option key={vertex} value={vertex}>
                  {vertex}
                </option>
              ))}
            </select>
          </div>

          <div className="route-actions">
            <button
              type="button"
              className="ghost-button"
              onClick={handleSwapRoute}
            >
              Inverter
            </button>
            <button
              type="button"
              className="ghost-button"
              onClick={handleResetRoute}
            >
              Resetar
            </button>
          </div>

          <div className="route-card">
            <span>Menor caminho</span>
            <strong>{routeSummary}</strong>
          </div>

          <div className="route-metrics">
            <div>
              <span>Distância total</span>
              <strong>
                {Number.isFinite(result.distance)
                  ? `${result.distance.toFixed(1)} km`
                  : "Sem rota"}
              </strong>
            </div>
            <div>
              <span>Passos</span>
              <strong>{stepCount}</strong>
            </div>
          </div>

          <button
            type="button"
            className="run-button"
            onClick={handleRunVisualization}
            disabled={!result.steps.length || isRunning}
          >
            {isRunning ? "Executando Algoritmo..." : "Executar Algoritmo"}
          </button>

          <p className="helper-text">
            bota pra gerar
          </p>
        </section>

        <section className="card graph-card">
          <div className="section-title">
            <h2>Grafo</h2>
            <p>
              As arestas em destaque pertencem ao caminho escolhido pelo
              algoritmo.
            </p>
          </div>

          <div className="execution-strip">
            <div className="execution-strip-top">
              <span>Etapa</span>
              <strong>
                {stepCount === 0
                  ? "0/0"
                  : `${Math.max(activeStepIndex + 1, 0)}/${stepCount}`}
              </strong>
            </div>
            <div className="progress-bar" aria-hidden="true">
              <div
                className="progress-bar-fill"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <p>
              {currentStep
                ? `Atualmente em ${currentStep.currentNode}. As atualizações aparecem em tempo real logo abaixo.`
                : "Pressione executar visualização para ver a animação do algoritmo."}
            </p>
          </div>

          <div className="graph-frame">
            <svg
              viewBox="0 0 100 100"
              role="img"
              aria-label="Grafo ponderado de Lagoa Nova"
            >
              {edges.map((edge) => {
                const from = positions[edge.from];
                const to = positions[edge.to];
                const edgeKey = [edge.from, edge.to].sort().join("::");
                const edgeGeometry = getEdgeGeometry(from, to, edgeKey);
                const isHighlighted = highlightedPathEdges.has(edgeKey);
                const isCurrentEdge =
                  currentStep &&
                  currentStep.currentNode &&
                  currentStep.updates.some(
                    (update) =>
                      [currentStep.currentNode, update.neighbor]
                        .sort()
                        .join("::") === edgeKey,
                  );

                return (
                  <g key={edgeKey}>
                    <path
                      d={edgeGeometry.pathD}
                      className={[
                        "edge",
                        isHighlighted ? "edge-highlight" : "",
                        isCurrentEdge ? "edge-current" : "",
                      ]
                        .filter(Boolean)
                        .join(" ")}
                    />
                    <text
                      x={edgeGeometry.labelX}
                      y={edgeGeometry.labelY - 1.4}
                      className="edge-label"
                    >
                      {edge.weight.toFixed(1)}
                    </text>
                  </g>
                );
              })}

              {vertices.map((vertex) => {
                const position = positions[vertex];
                const isStart = vertex === start;
                const isEnd = vertex === end;
                const isInPath = result.path.includes(vertex);
                const isVisited = visitedNodes.has(vertex);
                const isCurrent = currentStep?.currentNode === vertex;

                return (
                  <g key={vertex} className="node-group">
                    <circle
                      cx={position.x}
                      cy={position.y}
                      r="3.2"
                      className={[
                        "node",
                        isStart ? "node-start" : "",
                        isEnd ? "node-end" : "",
                        isInPath ? "node-path" : "",
                        isVisited ? "node-visited" : "",
                        isCurrent ? "node-current" : "",
                      ]
                        .filter(Boolean)
                        .join(" ")}
                    />
                    <text
                      x={position.x}
                      y={position.y - 4.8}
                      className="node-label"
                    >
                      {vertex}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="legend">
            <div>
              <span className="legend-swatch legend-start" /> Origem
            </div>
            <div>
              <span className="legend-swatch legend-end" /> Destino
            </div>
            <div>
              <span className="legend-swatch legend-path" /> Menor caminho
            </div>
            <div>
              <span className="legend-swatch legend-current" /> Vértice atual
            </div>
            <div>
              <span className="legend-swatch legend-visited" /> Visitado
            </div>
          </div>
        </section>

        <section className="card steps-card">
          <div className="section-title">
            <h2>Execução do algoritmo</h2>
            <p>
              Resumo de cada etapa:
            </p>
          </div>

          <div className="execution-banner">
            <span>Status</span>
            <strong>
              {isRunning
                ? "Executando"
                : activeStepIndex >= 0
                  ? "Concluído"
                  : "Aguardando execução"}
            </strong>
            <p>
              {currentStep
                ? `Processando ${currentStep.currentNode} com custo acumulado de ${currentStep.currentDistance.toFixed(1)} km. A próxima atualização será destacada automaticamente.`
                : "Escolha origem e destino, depois clique em executar visualização."}
            </p>
          </div>

          <div className="steps-list">
            {(visibleSteps.length > 0 ? visibleSteps : result.steps).map(
              (step, index) => (
                <article
                  key={`${step.currentNode}-${index}`}
                  className={[
                    "step-item",
                    currentStep?.currentNode === step.currentNode
                      ? "step-active"
                      : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                >
                  <div className="step-head">
                    <strong>
                      {index + 1}. {step.currentNode}
                    </strong>
                    <span>
                      {Number.isFinite(step.currentDistance)
                        ? `${step.currentDistance.toFixed(1)} km`
                        : "-"}
                    </span>
                  </div>

                  {step.updates.length > 0 ? (
                    <ul>
                      {step.updates.map((update) => (
                        <li key={`${step.currentNode}-${update.neighbor}`}>
                          {update.neighbor}: {update.newDistance.toFixed(1)} km
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="muted">
                      Nenhuma atualização de vizinho nesta etapa.
                    </p>
                  )}
                </article>
              ),
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
