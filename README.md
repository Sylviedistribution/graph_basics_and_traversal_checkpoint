# 📊 Graph Management System — BFS & DFS (JavaScript)

A command-line application written in JavaScript (Node.js) that implements a graph data structure using an adjacency list, allowing users to perform fundamental graph operations such as:

-Adding and removing edges

-Checking edge existence

-Displaying the graph

-Traversing the graph using Breadth-First Search (BFS) and Depth-First Search (DFS)

This project focuses on algorithmic correctness, clean architecture, and interactive testing via CLI.

## 🚀 Features

Graph representation using Adjacency List

Supports directed and undirected graphs

Full CLI interaction

Edge validation and safe input handling

Graph traversal algorithms:

-BFS (Breadth-First Search)

-DFS (Depth-First Search)

Clean and modular code structure

## 🛠️ Technologies

JavaScript (Node.js)

No external dependencies

## 📦 Installation

Make sure you have Node.js (>=14) installed.

git clone https://github.com/Sylviedistribution/graph_basics_and_traversal_checkpoint.git"

node test.js

## 🧠 Graph Model

The graph is implemented using an adjacency list:

Example:

0 → [1, 2]
1 → [0, 3]
2 → [0]
3 → [1]

```js
Graph visualization:
    0
   / \
  1   2
  |
  3
```
🧪 Usage Example

Step 1 — Define graph size
Enter the size of the graph: 4

Step 2 — Add edges
1 → Add Edge

Enter first vertex: 0

Enter second vertex: 1

1 → Add Edge

Enter first vertex: 0

Enter second vertex: 2

1 → Add Edge

Enter first vertex: 1

Enter second vertex: 3

Step 3 — BFS traversal

5 → BFS
Enter the starting vertex for BFS: 0

Output:

BFS traversal order: 0 -> 1 -> 2 -> 3
Step 4 — DFS traversal

6 → DFS
Enter the starting vertex for DFS: 0

Output:
0
1
3
2

## ⚙️ Algorithms
-Breadth-First Search (BFS)

-Uses a Queue (FIFO)

-Explores graph level by level

-Time Complexity: O(V + E)

-Space Complexity: O(V)

-Depth-First Search (DFS)

-Uses recursion (call stack)

-Explores graph deep before wide

-Time Complexity: O(V + E)

-Space Complexity: O(V)

## 🧩 Project Structure
```js
├── index.js
└── README.md
```
## ✅ Checkpoint Requirements — Compliance

### Requirement	Status:
-Graph using adjacency list	✅
-Add edge	✅
-Remove edge	✅
-Check edge existence	✅
-Display graph	✅
-BFS traversal	✅
-DFS traversal	✅
-Directed / Undirected support	✅
-Interactive testing	✅

### 🏆 Learning Outcomes:

-Graph data structures

-BFS & DFS traversal algorithms

-Input validation

-CLI interaction in Node.js

-Clean algorithmic logic