# Dijkstra — Grafos e Menor Caminho

> Projeto de conclusão do curso de Matemática Computacional Aplicada, desenvolvido para demonstrar a aplicação do algoritmo de Dijkstra na busca pelo menor caminho em um grafo urbano baseado em locais reais de Natal/RN.

##  Sobre o projeto

O projeto modela um cenário de deslocamento urbano na região de Lagoa Nova, em Natal/RN, utilizando um **grafo ponderado e não direcionado**.

Os locais reais são representados como vértices, enquanto as conexões entre eles representam possíveis rotas. Os pesos das arestas representam distâncias aproximadas em quilômetros.

A aplicação permite selecionar um ponto de origem e um destino e visualizar de forma interativa o menor caminho calculado pelo algoritmo de Dijkstra.

##  Funcionalidades

- Seleção de origem e destino
- Visualização interativa do grafo
- Cálculo do menor caminho
- Destaque visual da rota encontrada
- Exibição do custo total do caminho
- Visualização das etapas do algoritmo
- Histórico das relaxações realizadas pelo Dijkstra

##  Algoritmo

A implementação do **Dijkstra** foi desenvolvida em JavaScript e retorna:

- Menor caminho encontrado
- Custo total
- Distâncias calculadas
- Histórico das etapas de execução

Os pesos utilizados no grafo são aproximações definidas para fins didáticos e acadêmicos.

##  Locais utilizados

O grafo utiliza pontos conhecidos de Natal/RN e região:

- Midway Mall
- UnP Salgado Filho
- Unimed Antônio Basílio
- Posto Petrobras Salgado Filho
- Nordestão Salgado Filho
- IFRN
- UFRN
- Festa do Boi — Parnamirim

##  Tecnologias

- React
- JavaScript
- Vite
- SVG
- Algoritmos e Estruturas de Dados

##  Executando o projeto

Clone o repositório:

```bash
git clone https://github.com/unrealgio/Dijkstra.git
