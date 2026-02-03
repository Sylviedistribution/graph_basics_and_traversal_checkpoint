const readline = require("readline");
/**
 * Create readline interface for CLI interaction
 */
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});
/**
 * Prompt helper to get async user input
 */
function prompt(question) {
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      resolve(answer);
    });
  });
}

class Queue {
  constructor() {
    this.items = [];
  }

  // Enqueue: Add an element to the rear of the queue
  enqueue(element) {
    this.items.push(element);
    // console.log(`${element} added to the queue.`);
  }

  // Dequeue: Remove an element from the front of the queue
  dequeue() {
    if (this.isEmpty()) {
      console.log("Queue is empty.");
      return;
    }
    const removedElement = this.items.shift();
    // console.log(`${removedElement} removed from the queue.`);
    return removedElement;
  }

  // Peek: View the element at the front of the queue without removing it
  peek() {
    if (this.isEmpty()) {
      console.log("Queue is empty.");
      return;
    }
    console.log(`Front element is: ${this.items[0]}`);
    return this.items[0];
  }

  // Check if the queue is empty
  isEmpty() {
    return this.items.length === 0;
  }

  // Get the size of the queue
  size() {
    console.log(`Queue size is: ${this.items.length}`);
    return this.items.length;
  }

  // Print the queue
  print() {
    console.log("Queue contents:", this.items.join(" <- "));
  }
}

class GraphList {
  constructor(size, directed = false) {
    this.size = size;
    this.directed = directed;
    this.list = Array.from({ length: size }, () => []);
  }
  /**
   * Validate vertex indices
   */
  verifyEdge(u, v) {
    u = Number(u);
    v = Number(v);

    if (
      Number.isNaN(u) ||
      Number.isNaN(v) ||
      u < 0 ||
      u >= this.size ||
      v < 0 ||
      v >= this.size
    ) {
      throw new Error("Invalid vertex indices.");
    }

    return [u, v];
  }

  addEdge(u, v) {
    [u, v] = this.verifyEdge(u, v);

    this.list[u].push(v);
    // If graph is undirected, add reverse edge

    if (!this.directed) {
      this.list[v].push(u);
    }

    console.log(`Edge added between ${u} and ${v}`);
  }

  removeEdge(u, v) {
    [u, v] = this.verifyEdge(u, v);

    this.list[u] = this.list[u].filter((x) => x !== v);
    if (!this.directed) {
      this.list[v] = this.list[v].filter((x) => x !== u);
    }
    console.log(`Edge removed between ${u} and ${v}`);
  }

  /**
   * Check if an edge exists between u and v
   */
  hasEdge(u, v) {
    [u, v] = this.verifyEdge(u, v);
    return this.list[u].includes(v);
  }

   /**
   * Print the adjacency list
   */
  printGraph() {
    if (this.size === 0) {
      console.log("Graph is empty");
      return;
    }
    console.log("Adjacency list:");
    for (let i = 0; i < this.size; i++) {
      console.log("Vertix " + i + ": ");
      for (let j = 0; j < this.list[i].length; j++) {
        console.log(" -> " + this.list[i][j]);
      }
    }
  }

  bfs(start) {
    const visited = new Array(this.size).fill(false);
    const queue = new Queue();
    var stack = [];
    visited[start] = true;
    queue.enqueue(start);
    while (!queue.isEmpty()) {
      const current = queue.dequeue();
      stack.push(current);
      console.log(current);
      for (const neighbor of this.list[current]) {
        if (!visited[neighbor]) {
          visited[neighbor] = true;
          queue.enqueue(neighbor);
        }
      }
    }
    console.log("BFS traversal order:", stack);
  }

  //  DFS(sommet):
  //  marquer sommet visité
  //  afficher sommet

  //  Pour chaque voisin:
  //      s’il n’est pas visité:
  //          DFS(voisin)

  dfs(start, visited = new Array(this.size).fill(false)) {
    visited[start] = true;
    console.log(start);

    for (const neighbor of this.list[start]) {
      if (!visited[neighbor]) {
        this.dfs(neighbor, visited);
      }
    }
  }
}

displayMenu = function () {
  console.log(`Graph Management System: \n
        1. Add Edge\n
        2. Remove Edge\n
        3. Check if Edge Exists\n
        4. Display Graph\n
        5. BFS\n
        6. DFS\n
        7. Exit`);
};

async function runProgram() {
  do {
    var listSize = parseInt(await prompt("Enter the size of the graph: "));
    graph = new GraphList(parseInt(listSize));
  } while (isNaN(parseInt(listSize)) || parseInt(listSize) <= 0);

  while (true) {
    displayMenu();
    const choice = parseInt(await prompt("Enter your choice: "));

    switch (choice) {
      case 1:
        const u = parseInt(await prompt("Enter first vertex: "));
        const v = parseInt(await prompt("Enter second vertex: "));
        graph.addEdge(u, v);
        break;

      case 2:
        const u2 = parseInt(await prompt("Enter first vertex to remove: "));
        const v2 = parseInt(await prompt("Enter second vertex to remove: "));
        graph.removeEdge(u2, v2);
        break;

      case 3:
        const u3 = parseInt(await prompt("Enter first vertex to check: "));
        const v3 = parseInt(await prompt("Enter second vertex to check: "));
        if (graph.hasEdge(u3, v3)) {
          console.log(`Edge exists between ${u3} and ${v3}`);
        } else {
          console.log(`Edge does not exist between ${u3} and ${v3}`);
        }
        break;

      case 4:
        graph.printGraph();
        break;

      case 5:
        const startVertex = parseInt(
          await prompt("Enter the starting vertex for BFS: "),
        );
        graph.bfs(startVertex);
        break;

      case 6:
        const startVertex2 = parseInt(
          await prompt("Enter the starting vertex for DFS: "),
        );
        graph.dfs(startVertex2);
        break;

      case 7:
        console.log("Exiting program.");
        rl.close();
        return;
    }
  }
}
runProgram();
