const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function prompt(question) {
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      resolve(answer);
    });
  });
}

class GraphMatrix {
  constructor(size) {
    this.size = size;
    this.matrix = Array.from({ length: size }, () => Array(size).fill(0));
  }

  addEdge(u, v) {
    this.matrix[u][v] = 1;
    this.matrix[v][u] = 1;
    console.log(`Edge added between ${u} and ${v}`);
  }

  removeEdge(u, v) {
    {
      this.matrix[u][v] = 0;
      this.matrix[v][u] = 0;
      console.log(`Edge removed between ${u} and ${v}`);
    }
  }

  hasEdge(u, v) {
    return this.matrix[u][v] === 1;
  }

  printGraph() {
    if (this.size === 0) {
      console.log("Graph is empty");
      return;
    }
    console.log("Adjacency Matrix:");
    for (let i = 0; i < this.size; i++) {
      console.log("Vertix " + i + ": " + this.matrix[i].join(" "));
      for (let j = 0; j < this.size; j++) {
        if (this.hasEdge(i, j)) {
          console.log(j);
        }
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
        5. Exit`);
};

async function runProgram() {
  while (true) {
    displayMenu();
    const choice = await prompt("Enter your choice: ");

    switch (choice) {
      case "1":
        const u = await prompt("Enter first vertex: ");
        const v = await prompt("Enter second vertex: ");
        graph.addEdge(u, v);
        break;
      case "2":
        const u2 = await prompt("Enter first vertex to remove: ");
        const v2 = await prompt("Enter second vertex to remove: ");
        graph.removeEdge(u2, v2);
        break;
      case "3":
        const u3 = await prompt("Enter first vertex to check: ");
        const v3 = await prompt("Enter second vertex to check: ");
        if (graph.hasEdge(u3, v3)) {
          console.log(`Edge exists between ${u3} and ${v3}`);
        } else {
          console.log("Contact not found.");
        }
        break;
      case "4":
        graph.printGraph();
        break;
    }
  }
}

runProgram();
