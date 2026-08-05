// Importa as classes desenvolvidas em sala
import Queue from "./";
import Stack from "./";

// ==========================================
// GRAFOS DE TESTE
// ==========================================

// Grafo Conexo e Acíclico (Árvore)
const grafoArvore = {
  A: ["B", "C"],
  B: ["A", "D", "E"],
  C: ["A", "F"],
  D: ["B"],
  E: ["B"],
  F: ["C"]
};

// Grafo Conexo com Ciclo
const grafoComCiclo = {
  A: ["B", "C"],
  B: ["A", "D", "E"],
  C: ["A", "F"],
  D: ["B", "E"], // Conexão extra D-E que fecha um ciclo
  E: ["B", "D"],
  F: ["C"]
};

// Grafo Desconexo (com nós isolados)
const grafoDesconexo = {
  A: ["B"],
  B: ["A"],
  C: ["D"],
  D: ["C"],
  E: [] // Nó totalmente isolado
};

// ==========================================
// EXERCÍCIO 1: BFS COM DISTÂNCIAS E CAMINHOS
// ==========================================
function obterDistanciasEBFS(grafo, inicio) {

    const visitados = new Set()
    const fila = new Queue()

    const distancias = {}
    const pais = {}

    distancias[inicio] = 0
    pais[inicio] = null

    fila.enqueue(inicio)

    visitados.add[inicio];

    while(!fila.isEmpty()){
        const atual = fila.dequeue()

        for(const vizinho of grafo[atual]){
            if(!visitados.has(vizinho)){
                visitados.add(vizinho)

                distancias[vizinho] = distancias[atual] + 1

                pais[vizinho] = atual

                fila.enqueue(vizinho)
            }
        }
    }

    const caminhos = {};

    for (const vertice in distancias) {

        const caminho = [];

        let atual = vertice;

        while (atual !== null) {

            caminho.unshift(atual);

            atual = pais[atual];
        }

        caminhos[vertice] = caminho;
    }

    return {
        distancias,
        caminhos
    };
}

// ==========================================
// EXERCÍCIO 2: DETECÇÃO DE CICLOS COM DFS
// ==========================================
function detectarCiclo(grafo, inicio) {
function detectarCiclo(grafo, inicio) {

    const pilha = new Stack();

    const visitados = new Set();

    pilha.push({
        vertice: inicio,
        pai: null
    });

    while (!pilha.isEmpty()) {

        const { vertice, pai } = pilha.pop();

        if (!visitados.has(vertice)) {

            visitados.add(vertice);

            for (const vizinho of grafo[vertice]) {

                if (!visitados.has(vizinho)) {

                    pilha.push({
                        vertice: vizinho,
                        pai: vertice
                    });

                } else if (vizinho !== pai) {

                    return true;
                }
            }
        }
    }

    return false;
}
}

// ==========================================
// EXERCÍCIO 3: COMPONENTES CONEXOS
// ==========================================
function contarComponentesConexos(grafo) {
function contarComponentesConexos(grafo) {

    const visitados = new Set();

    let componentes = 0;

    for (const vertice in grafo) {

        if (!visitados.has(vertice)) {

            componentes++;

            const fila = new Queue();

            fila.enqueue(vertice);

            visitados.add(vertice);

            while (!fila.isEmpty()) {

                const atual = fila.dequeue();

                for (const vizinho of grafo[atual]) {

                    if (!visitados.has(vizinho)) {

                        visitados.add(vizinho);

                        fila.enqueue(vizinho);
                    }
                }
            }
        }
    }

    return componentes;
}
}

// ==========================================
// TESTES DE VALIDAÇÃO
// ==========================================

console.log("--- TESTANDO EXERCÍCIO 1 (BFS) ---");
console.log(obterDistanciasEBFS(grafoArvore, "A")); 
/* Saída esperada:
{
  "distancias": { "A": 0, "B": 1, "C": 1, "D": 2, "E": 2, "F": 2 },
  "caminhos": {
    "A": ["A"],
    "B": ["A", "B"],
    "C": ["A", "C"],
    "D": ["A", "B", "D"],
    "E": ["A", "B", "E"],
    "F": ["A", "C", "F"]
  }
}
*/

console.log("\n--- TESTANDO EXERCÍCIO 2 (DFS - Ciclo) ---");
console.log("Grafo Árvore tem ciclo?", detectarCiclo(grafoArvore, "A")); // Saída esperada: false
console.log("Grafo com Ciclo tem ciclo?", detectarCiclo(grafoComCiclo, "A")); // Saída esperada: true

console.log("\n--- TESTANDO EXERCÍCIO 3 (Componentes Conexos) ---");
console.log("Qtd Componentes grafoArvore:", contarComponentesConexos(grafoArvore)); // Saída esperada: 1
console.log("Qtd Componentes grafoDesconexo:", contarComponentesConexos(grafoDesconexo)); // Saída esperada: 3