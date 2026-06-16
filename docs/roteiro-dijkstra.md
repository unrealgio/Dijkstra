# Exemplo de execução do Dijkstra

## Cenário

- Origem: Midway Mall
- Destino: Festa do Boi em Parnamirim
- Critério de peso: distância aproximada em quilômetros

## Caminho encontrado

1. Midway Mall -> UnP Salgado Filho = 1.2 km
2. UnP Salgado Filho -> Nordestão Salgado Filho = 1.7 km
3. Nordestão Salgado Filho -> IFRN = 1.4 km
4. IFRN -> Festa do Boi em Parnamirim = 10.8 km

## Custo total

15.1 km

## Justificativa

Esse foi o menor custo acumulado entre as rotas possíveis no grafo modelado. O algoritmo de Dijkstra escolhe, a cada etapa, o vértice ainda não visitado com a menor distância conhecida e atualiza os vizinhos quando encontra um caminho mais barato.

## Comparação com rotas alternativas

- Midway Mall -> Unimed Antônio Basílio -> UFRN -> Festa do Boi em Parnamirim = 16.4 km
- Midway Mall -> UnP Salgado Filho -> Posto Petrobras Salgado Filho -> Nordestão Salgado Filho -> Festa do Boi em Parnamirim = 16.3 km

Como 15.1 km é menor, esse é o melhor caminho para o exemplo do trabalho.
