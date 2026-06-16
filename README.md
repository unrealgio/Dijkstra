# Projeto de Grafos - Lagoa Nova, Natal/RN

Este projeto modela um cenário de deslocamento urbano em Lagoa Nova usando um grafo ponderado e não direcionado.

## Vértices

- Midway Mall
- UnP Salgado Filho
- Unimed Antônio Basílio
- Posto Petrobras Salgado Filho
- Nordestão Salgado Filho
- IFRN
- UFRN
- Festa do Boi em Parnamirim

## Modelo matemático

- Vértices representam locais reais.
- Arestas representam conexões viárias possíveis entre esses locais.
- Pesos representam distância aproximada em quilômetros.

## Observação importante

Os pesos foram definidos como uma aproximação didática para o trabalho acadêmico. A ideia é permitir a explicação do algoritmo de Dijkstra com um conjunto de pontos conhecidos e um caminho final fácil de justificar.

## Caminho de estudo sugerido

Uma boa origem e destino para demonstrar o algoritmo é:

- Origem: Midway Mall
- Destino: Festa do Boi em Parnamirim

Isso permite comparar rotas alternativas e mostrar por que o algoritmo escolhe o menor custo acumulado.

## Algoritmo

O projeto já inclui uma implementação de Dijkstra em JavaScript puro na pasta `src/algorithms`.

Ela retorna:

- caminho final;
- custo total;
- distâncias atualizadas;
- histórico passo a passo das relaxações feitas pelo algoritmo.

## Interface React

A pasta `src` agora também inclui uma interface React com:

- seleção de origem e destino;
- visualização do grafo em SVG;
- destaque automático do menor caminho;
- painel com as etapas do Dijkstra.
