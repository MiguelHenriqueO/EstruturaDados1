import Queue from './lib/Queue.mjs';

const grafo ={
    A: ['B', 'C'],
    B: ['D', 'E'],
    C: ['F'],
    D: [],
    E: [],
    F: []
}

//implementação da busca em largura (BFS)

function bfs(grafo, inicio){
    //Set é uma estrutura de dados nativa do JavaScript (como se fosse um array), mas com duas regras: não permite elementos duplicados e faz uma busca instantanea que descobre se um elemento existe ou não com o .has() (que é mais rapido do que o .includes() de um array)
    const visitados = new Set();

    const fila = new Queue();

    fila.enqueue(inicio);

    //criar um laço que roda enquanto a fila não estiver vazia

    while(!fila.isEmpty()){
        //remove o primeiro elemento da fila (o mais antigo) e guarda na variável 'no'
        const no = fila.dequeue();

        // o método .has() checa se o no atual não está dentro do conjunto de visitados
        if(!visitados.has(no)){

            //exibe o no atual
            console.log(no);
            
            //metodo de adicionar o no atual no conjunto para marcar que ele já foi visitado
            visitados.add(no);

            //percorre cada um dos vizinhos do no atual da lista de adjascentes
            for(const vizinho of grafo[no]){
                //encherga se o vizinho ainda não foi visitado, e se não tiver sido, adiciona ele na fila para ser visitado depois
                if(!visitados.has(vizinho)){
                    fila.enqueue(vizinho);
                
                }
            }
        }
    }

}

bfs(grafo, 'A')