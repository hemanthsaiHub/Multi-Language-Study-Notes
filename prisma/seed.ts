import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const PALETTE = ["#E8A33D", "#5EC8D8", "#6FCF97", "#D97757", "#9B8AFB", "#F0779A"];
let colorIdx = 0;
const nextColor = () => PALETTE[colorIdx++ % PALETTE.length];

interface NoteSeed {
  title: string;
  content: string;
  tags: string[];
  cards?: [string, string][];
}

interface FolderSeed {
  name: string;
  notes: NoteSeed[];
}

const DATA: FolderSeed[] = [
  {
    name: "ML Fundamentals",
    notes: [
      {
        title: "Gradient Descent",
        tags: ["optimization", "fundamentals"],
        content: `# Gradient Descent

Gradient descent is an optimization algorithm used to minimize a loss function by
iteratively moving in the direction of steepest descent (the negative gradient).

## Key idea

\`\`\`
theta = theta - learning_rate * gradient(loss, theta)
\`\`\`

- **Learning rate** controls step size. Too high overshoots; too low is slow.
- **Batch vs stochastic vs mini-batch**: full dataset vs one example vs a small batch per step.
- Converges to a local minimum for non-convex loss surfaces (like neural nets).

## Why it matters

Nearly every deep learning model is trained with a variant of this
(SGD, Adam, RMSProp) rather than solved analytically.`,
        cards: [
          ["What does gradient descent minimize?", "A loss function, by moving parameters in the direction of steepest descent (the negative gradient)."],
          ["What happens if the learning rate is too high?", "The optimizer can overshoot the minimum and fail to converge, or diverge entirely."],
          ["Name the three variants of gradient descent by batch size.", "Batch (full dataset), stochastic (one example), and mini-batch (small batch) gradient descent."]
        ]
      },
      {
        title: "Overfitting vs Underfitting",
        tags: ["ml", "fundamentals"],
        content: `# Overfitting vs Underfitting

## Underfitting
Model is too simple to capture the pattern in the data. High error on both
training and test sets ("high bias").

## Overfitting
Model memorizes training data, including noise. Low training error but high
test error ("high variance").

## Fixes
- **Underfitting**: bigger model, more features, train longer, reduce regularization.
- **Overfitting**: more data, regularization (L1/L2, dropout), early stopping,
  simpler model, data augmentation, cross-validation.

## The bias-variance tradeoff
Total error = bias² + variance + irreducible noise. Reducing one often raises
the other — the goal is the sweet spot that minimizes total error on unseen data.`,
        cards: [
          ["What's the difference between high bias and high variance?", "High bias = underfitting (too simple, misses the pattern). High variance = overfitting (too complex, memorizes noise)."],
          ["Name three ways to fix overfitting.", "Any three of: more data, regularization (L1/L2/dropout), early stopping, simpler model, data augmentation, cross-validation."]
        ]
      },
      {
        title: "Neural Network Basics",
        tags: ["deep-learning", "fundamentals"],
        content: `# Neural Network Basics

A neural network is layers of neurons, each computing a weighted sum of inputs
plus a bias, passed through a nonlinear activation function.

\`\`\`
output = activation(W * x + b)
\`\`\`

## Key pieces
- **Activation functions**: ReLU (most common in hidden layers), sigmoid/softmax
  (output layer for probabilities), tanh.
- **Forward pass**: compute predictions layer by layer.
- **Backpropagation**: compute gradients of the loss w.r.t. every weight using
  the chain rule, then update weights via gradient descent.
- **Layers**: dense (fully connected), convolutional (images), recurrent/
  transformer (sequences).

## Why nonlinearity matters
Stacking linear layers without activation functions collapses to a single
linear function — nonlinearity is what lets networks learn complex patterns.`,
        cards: [
          ["Why do neural networks need nonlinear activation functions?", "Without them, stacking layers is mathematically equivalent to one linear layer — nonlinearity lets the network model complex, non-linear patterns."],
          ["What is backpropagation?", "The algorithm that computes the gradient of the loss with respect to every weight, using the chain rule, so gradient descent can update them."]
        ]
      }
    ]
  },
  {
    name: "Python Fundamentals",
    notes: [
      {
        title: "Python Core Syntax",
        tags: ["python", "fundamentals", "syntax"],
        content: `# Python Core Syntax

## Variables & types
Python is dynamically typed — no declarations needed.
\`\`\`python
x = 5           # int
y = 3.14        # float
name = "Ada"    # str
is_ready = True # bool
items = [1, 2, 3]      # list (mutable)
point = (1, 2)         # tuple (immutable)
person = {"name": "Ada"}  # dict
unique = {1, 2, 3}     # set
\`\`\`

## Control flow
\`\`\`python
if x > 3:
    print("big")
elif x == 3:
    print("equal")
else:
    print("small")

for i in range(5):
    print(i)

while x > 0:
    x -= 1
\`\`\`

## Functions
\`\`\`python
def greet(name, greeting="Hello"):
    return f"{greeting}, {name}!"
\`\`\`

## Comprehensions
\`\`\`python
squares = [n**2 for n in range(10) if n % 2 == 0]
\`\`\`

## Key gotchas
- Indentation is syntactic (no braces).
- Mutable default arguments (\`def f(x=[])\`) are a classic bug — the list persists across calls.
- Everything is an object, including functions and classes.

## Learn more
- [Official Python tutorial](https://docs.python.org/3/tutorial/) — the canonical starting point
- [Python docs](https://docs.python.org/3/) — full language & standard library reference
- [Real Python](https://realpython.com/) — in-depth tutorials on almost everything
- [learnpython.org](https://www.learnpython.org/) — free interactive exercises`,
        cards: [
          ["What are Python's four core built-in collection types?", "list (mutable, ordered), tuple (immutable, ordered), dict (key-value), and set (unique, unordered)."],
          ["Why is a mutable default argument like def f(x=[]) dangerous?", "The default list is created once and shared across all calls that don't pass their own argument, so mutations persist unexpectedly between calls."],
          ["How does Python denote code blocks?", "Indentation, not braces — consistent whitespace defines scope for if/for/while/def/class blocks."]
        ]
      },
      {
        title: "Python: OOP & Modules",
        tags: ["python", "oop"],
        content: `# Python: OOP & Modules

## Classes
\`\`\`python
class Animal:
    def __init__(self, name):
        self.name = name

    def speak(self):
        raise NotImplementedError

class Dog(Animal):
    def speak(self):
        return f"{self.name} says Woof"
\`\`\`

- \`__init__\` is the constructor.
- Inheritance: \`class Dog(Animal)\`.
- Dunder methods (\`__str__\`, \`__eq__\`, \`__len__\`) let objects work with built-ins.

## Modules & packages
\`\`\`python
import math
from collections import Counter
from mypackage.utils import helper
\`\`\`
A folder with an \`__init__.py\` is a package. \`pip install\` manages third-party
packages; virtual environments (\`venv\`) isolate project dependencies.

## Error handling
\`\`\`python
try:
    risky()
except ValueError as e:
    print(f"bad value: {e}")
finally:
    cleanup()
\`\`\`

## Decorators
\`\`\`python
def timer(func):
    def wrapper(*args, **kwargs):
        start = time.time()
        result = func(*args, **kwargs)
        print(time.time() - start)
        return result
    return wrapper

@timer
def slow_function(): ...
\`\`\``,
        cards: [
          ["What is the purpose of __init__ in a Python class?", "It's the constructor — it runs when a new instance is created, typically to set up initial attributes."],
          ["What does a decorator like @timer do?", "It wraps a function to add behavior (e.g. timing, logging) before/after the original function runs, without modifying the function's own code."]
        ]
      }
    ]
  },
  {
    name: "JavaScript Fundamentals",
    notes: [
      {
        title: "JS Core Concepts",
        tags: ["javascript", "fundamentals"],
        content: `# JavaScript Core Concepts

## Variables
\`\`\`js
let count = 0;       // block-scoped, reassignable
const name = "Ada";  // block-scoped, not reassignable
var old = "avoid";   // function-scoped, legacy
\`\`\`

## Types
Primitives: \`string\`, \`number\`, \`boolean\`, \`null\`, \`undefined\`, \`symbol\`, \`bigint\`.
Everything else (objects, arrays, functions) is an object.

## Functions & closures
\`\`\`js
function add(a, b) { return a + b; }
const multiply = (a, b) => a * b;   // arrow function

function makeCounter() {
  let count = 0;
  return () => ++count;   // closure: remembers count
}
\`\`\`

## Async
\`\`\`js
async function fetchUser(id) {
  const res = await fetch("/api/users/" + id);
  return res.json();
}
\`\`\`
Under the hood: the **event loop** processes the call stack, then microtasks
(Promises), then macrotasks (setTimeout, I/O).

## Equality
Use \`===\` (strict) over \`==\` (loose, does type coercion — \`"5" == 5\` is true,
\`"5" === 5\` is false).

## Learn more
- [MDN JavaScript docs](https://developer.mozilla.org/en-US/docs/Web/JavaScript) — the definitive reference
- [javascript.info](https://javascript.info/) — a thorough, free modern JS tutorial
- [MDN JavaScript learning path](https://developer.mozilla.org/en-US/docs/Learn/JavaScript) — structured lessons`,
        cards: [
          ["What's the difference between let, const, and var?", "let and const are block-scoped (only exist within the {} they're declared in); var is function-scoped. const can't be reassigned; let can. var is legacy and generally avoided."],
          ["What is a closure?", "A function that remembers variables from its enclosing scope even after that outer function has returned — e.g. a counter function that keeps its own private count."],
          ["Why prefer === over ==?", "== performs type coercion before comparing (\"5\" == 5 is true), which causes subtle bugs; === compares value and type together."]
        ]
      },
      {
        title: "JS: Arrays, Objects & the DOM",
        tags: ["javascript", "arrays", "dom"],
        content: `# JS: Arrays, Objects & the DOM

## Array methods
\`\`\`js
const nums = [1, 2, 3, 4];
nums.map(n => n * 2);        // [2, 4, 6, 8]
nums.filter(n => n % 2 === 0); // [2, 4]
nums.reduce((sum, n) => sum + n, 0); // 10
nums.find(n => n > 2);       // 3
\`\`\`
None of these mutate the original array (unlike \`push\`, \`sort\`, \`splice\`).

## Destructuring & spread
\`\`\`js
const { name, age } = person;
const [first, ...rest] = [1, 2, 3];
const merged = { ...obj1, ...obj2 };
\`\`\`

## The DOM
\`\`\`js
document.querySelector(".btn").addEventListener("click", () => {
  document.getElementById("output").textContent = "Clicked!";
});
\`\`\`

## Promises
\`\`\`js
fetch("/api/data")
  .then(res => res.json())
  .then(data => console.log(data))
  .catch(err => console.error(err));
\`\`\`
\`async/await\` is syntactic sugar over the same Promise mechanism.`,
        cards: [
          ["Do map/filter/reduce mutate the original array?", "No — they return a new array/value. push, sort, and splice do mutate the original."],
          ["What does the spread operator (...) do when merging objects?", "It copies the properties of each object into a new object, e.g. { ...obj1, ...obj2 } — later spreads override earlier keys with the same name."]
        ]
      }
    ]
  },
  {
    name: "TypeScript Essentials",
    notes: [
      {
        title: "TypeScript Basics",
        tags: ["typescript", "fundamentals"],
        content: `# TypeScript Basics

TypeScript adds static types on top of JavaScript, checked at compile time.

## Basic types
\`\`\`ts
let age: number = 30;
let name: string = "Ada";
let items: string[] = ["a", "b"];
let point: [number, number] = [1, 2]; // tuple

interface User {
  id: string;
  name: string;
  email?: string; // optional
}

type Status = "pending" | "active" | "done"; // union type
\`\`\`

## Functions
\`\`\`ts
function add(a: number, b: number): number {
  return a + b;
}
\`\`\`

## Generics
\`\`\`ts
function firstItem<T>(arr: T[]): T {
  return arr[0];
}
\`\`\`
Generics let a function/type work with any type while keeping full type safety
— \`firstItem<number>([1,2,3])\` returns a \`number\`, not \`any\`.

## interface vs type
Both describe object shapes. \`interface\` can be extended/merged; \`type\` can
represent unions, intersections, and primitives directly. Use whichever your
team's style guide prefers — they're largely interchangeable for objects.

## Learn more
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html) — the official, well-written guide
- [TypeScript docs](https://www.typescriptlang.org/docs/) — reference & playground
- [TypeScript Playground](https://www.typescriptlang.org/play) — try snippets in the browser`,
        cards: [
          ["What problem does TypeScript solve that plain JavaScript doesn't?", "It adds static type checking at compile time, catching type-related bugs (wrong argument types, typos in property names) before the code runs."],
          ["What is a generic like <T> used for?", "Writing a function or type that works with any type while preserving type information — e.g. firstItem<number>([1,2,3]) returns a number, not any."]
        ]
      }
    ]
  },
  {
    name: "Java Fundamentals",
    notes: [
      {
        title: "Java Core Syntax",
        tags: ["java", "fundamentals"],
        content: `# Java Core Syntax

## Structure
Every Java program lives in a class, and execution starts at \`main\`:
\`\`\`java
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, world");
    }
}
\`\`\`

## Types
Java is statically typed with primitives (\`int\`, \`double\`, \`boolean\`, \`char\`)
and objects (\`String\`, \`Integer\`, custom classes). Primitives aren't objects —
that's what wrapper classes like \`Integer\` are for (needed in collections).

## Classes & OOP
\`\`\`java
public class Animal {
    protected String name;
    public Animal(String name) { this.name = name; }
    public String speak() { return name + " makes a sound"; }
}

public class Dog extends Animal {
    public Dog(String name) { super(name); }
    @Override
    public String speak() { return name + " says Woof"; }
}
\`\`\`

## Collections
\`\`\`java
List<String> names = new ArrayList<>();
Map<String, Integer> ages = new HashMap<>();
\`\`\`

## Key concepts
- **Compiled to bytecode**, runs on the JVM — "write once, run anywhere."
- **Strongly typed**: types are checked at compile time, no implicit coercion between unrelated types.
- **Garbage collected**: no manual memory management.
- **Checked exceptions**: methods must declare (\`throws\`) exceptions callers must handle.

## Learn more
- [Oracle's official Java tutorials](https://docs.oracle.com/javase/tutorial/) — the classic starting point
- [dev.java](https://dev.java/) — modern official learning hub
- [Java Language Specification](https://docs.oracle.com/javase/specs/) — for when you need the exact rules`,
        cards: [
          ["What does 'write once, run anywhere' mean for Java?", "Java source compiles to bytecode, which runs on any machine with a JVM (Java Virtual Machine), rather than compiling to platform-specific machine code."],
          ["Why does Java need both int and Integer?", "int is a primitive (fast, fixed-size, not an object); Integer is its object wrapper, needed when a type must be an object — e.g. inside a List<Integer>, since generics don't work with primitives directly."]
        ]
      }
    ]
  },
  {
    name: "C++ Fundamentals",
    notes: [
      {
        title: "C++ Core Concepts",
        tags: ["cpp", "fundamentals"],
        content: `# C++ Core Concepts

## Structure
\`\`\`cpp
#include <iostream>
using namespace std;

int main() {
    cout << "Hello, world" << endl;
    return 0;
}
\`\`\`

## Memory: stack vs heap
\`\`\`cpp
int x = 5;                 // stack, auto-freed
int* p = new int(5);       // heap, must delete manually
delete p;

// Modern C++: prefer smart pointers
#include <memory>
unique_ptr<int> up = make_unique<int>(5); // auto-freed when out of scope
\`\`\`

## Pointers & references
\`\`\`cpp
int a = 10;
int* ptr = &a;   // pointer: holds an address
int& ref = a;    // reference: an alias for a, can't be null/reassigned
\`\`\`

## Classes
\`\`\`cpp
class Animal {
public:
    Animal(string name) : name(name) {}
    virtual string speak() { return name + " makes a sound"; }
protected:
    string name;
};
\`\`\`
\`virtual\` enables polymorphism — without it, the base class method is always
called regardless of the actual object type.

## Why C++ is fast
No garbage collector, direct memory control, compiles to native machine code,
zero-cost abstractions (features that cost nothing at runtime if unused).

## Learn more
- [cppreference.com](https://en.cppreference.com/w/) — the definitive language & library reference
- [LearnCpp.com](https://www.learncpp.com/) — a thorough, free, well-regarded tutorial series
- [isocpp.org](https://isocpp.org/get-started) — official "getting started" hub`,
        cards: [
          ["What's the key difference between a pointer and a reference in C++?", "A pointer holds a memory address and can be reassigned or null; a reference is an alias for an existing variable, can't be null, and can't be reseated after initialization."],
          ["Why use unique_ptr instead of raw new/delete?", "unique_ptr automatically frees its memory when it goes out of scope (RAII), preventing memory leaks from a forgotten delete."],
          ["What does the virtual keyword enable in C++?", "Polymorphism — it makes a method overridable so calling it through a base-class pointer/reference invokes the derived class's version."]
        ]
      }
    ]
  },
  {
    name: "Go Fundamentals",
    notes: [
      {
        title: "Go Core Concepts",
        tags: ["go", "golang", "fundamentals"],
        content: `# Go Core Concepts

## Structure
\`\`\`go
package main

import "fmt"

func main() {
    fmt.Println("Hello, world")
}
\`\`\`

## Types & variables
\`\`\`go
var age int = 30
name := "Ada"          // short declaration, type inferred
const Pi = 3.14159
\`\`\`

## Structs (Go has no classes)
\`\`\`go
type Animal struct {
    Name string
}

func (a Animal) Speak() string {
    return a.Name + " makes a sound"
}
\`\`\`
Methods attach to types via a "receiver" (\`(a Animal)\`), rather than living
inside a class body.

## Goroutines & channels — Go's standout feature
\`\`\`go
func worker(id int, ch chan<- string) {
    ch <- fmt.Sprintf("worker %d done", id)
}

func main() {
    ch := make(chan string)
    go worker(1, ch)      // runs concurrently, cheap (not an OS thread)
    fmt.Println(<-ch)     // blocks until a value arrives
}
\`\`\`

## Error handling
Go has no exceptions for normal control flow — functions return an explicit
\`error\` value that callers must check:
\`\`\`go
result, err := doSomething()
if err != nil {
    log.Fatal(err)
}
\`\`\`

## Learn more
- [A Tour of Go](https://go.dev/tour/) — official interactive introduction
- [Go documentation](https://go.dev/doc/) — official docs hub
- [Go by Example](https://gobyexample.com/) — practical, annotated code examples`,
        cards: [
          ["What are goroutines?", "Lightweight, cheap concurrent functions managed by the Go runtime (not OS threads) — started with the go keyword."],
          ["How does Go typically handle errors, instead of exceptions?", "Functions return an explicit error value as their last return value, and callers check if err != nil rather than using try/catch."]
        ]
      }
    ]
  },
  {
    name: "SQL & Databases",
    notes: [
      {
        title: "SQL Fundamentals",
        tags: ["sql", "databases", "fundamentals"],
        content: `# SQL Fundamentals

## Core queries
\`\`\`sql
SELECT name, email FROM users WHERE age > 18 ORDER BY name;

INSERT INTO users (name, email) VALUES ('Ada', 'ada@example.com');

UPDATE users SET email = 'new@example.com' WHERE id = 1;

DELETE FROM users WHERE id = 1;
\`\`\`

## Joins
\`\`\`sql
SELECT orders.id, users.name
FROM orders
JOIN users ON orders.user_id = users.id;
\`\`\`
- **INNER JOIN**: only matching rows in both tables.
- **LEFT JOIN**: all rows from the left table, matched or not.
- **RIGHT / FULL JOIN**: less common, mirror/union of the above.

## Aggregation
\`\`\`sql
SELECT user_id, COUNT(*) as order_count
FROM orders
GROUP BY user_id
HAVING COUNT(*) > 5;
\`\`\`
(\`WHERE\` filters rows before grouping; \`HAVING\` filters after grouping.)

## Indexes
An index is a lookup structure (usually a B-tree) that speeds up \`WHERE\`/\`JOIN\`
lookups on a column, at the cost of slower writes and extra storage.

## Normalization
Splitting data into related tables to avoid duplication (e.g. a separate
\`users\` and \`orders\` table linked by \`user_id\`) — trades some query
complexity for data integrity and smaller storage.`,
        cards: [
          ["What's the difference between WHERE and HAVING?", "WHERE filters individual rows before grouping; HAVING filters groups after a GROUP BY/aggregation has been applied."],
          ["What does an INNER JOIN return, compared to a LEFT JOIN?", "INNER JOIN returns only rows with matches in both tables; LEFT JOIN returns all rows from the left table, with NULLs for unmatched right-table columns."],
          ["What's the tradeoff of adding a database index?", "Faster reads/lookups on that column, but slower writes (the index must be updated) and extra storage."]
        ]
      }
    ]
  },
  {
    name: "Git & Version Control",
    notes: [
      {
        title: "Git Essentials",
        tags: ["git", "version-control", "fundamentals"],
        content: `# Git Essentials

## The three areas
Working directory → **staging area** (\`git add\`) → **repository** (\`git commit\`).

## Daily commands
\`\`\`bash
git status
git add file.txt          # or: git add .
git commit -m "message"
git push origin main
git pull
\`\`\`

## Branching
\`\`\`bash
git branch feature-x
git checkout feature-x     # or: git checkout -b feature-x (create + switch)
git merge feature-x        # bring changes into current branch
\`\`\`

## Undoing things
\`\`\`bash
git restore file.txt              # discard unstaged changes
git reset --soft HEAD~1           # undo last commit, keep changes staged
git revert <commit>               # create a new commit that undoes one
\`\`\`
\`reset\` rewrites history (dangerous on shared branches); \`revert\` is
history-safe because it adds a new commit instead of erasing one.

## Merge conflicts
Happen when the same lines were changed differently on both branches. Git
marks the conflicting section with \`<<<<<<<\`, \`=======\`, \`>>>>>>>\` — edit the
file to the intended result, then \`git add\` and commit.`,
        cards: [
          ["What's the difference between git reset and git revert?", "reset rewrites history by moving the branch pointer (dangerous if others have pulled that history); revert creates a new commit that undoes the changes, safe for shared branches."],
          ["What are Git's three areas a change passes through?", "Working directory (uncommitted edits) → staging area (git add) → repository (git commit)."]
        ]
      }
    ]
  },
  {
    name: "Data Structures & Algorithms",
    notes: [
      {
        title: "Big O & Common Data Structures",
        tags: ["algorithms", "data-structures", "fundamentals"],
        content: `# Big O & Common Data Structures

## Big O cheat sheet
| Structure | Access | Search | Insert | Delete |
|---|---|---|---|---|
| Array | O(1) | O(n) | O(n) | O(n) |
| Linked List | O(n) | O(n) | O(1)* | O(1)* |
| Hash Map | — | O(1) avg | O(1) avg | O(1) avg |
| Binary Search Tree (balanced) | O(log n) | O(log n) | O(log n) | O(log n) |

\\*at a known position; O(n) to find that position first.

## Common sorting algorithms
- **Quicksort**: O(n log n) average, in-place, divide & conquer on a pivot.
- **Merge sort**: O(n log n) guaranteed, stable, needs extra space.
- **Bubble/insertion sort**: O(n²), simple, fine for tiny/near-sorted inputs.

## Core techniques
- **Two pointers**: e.g. finding a pair summing to a target in a sorted array.
- **Sliding window**: track a subarray/substring while expanding/shrinking it.
- **Recursion + memoization** (dynamic programming): cache overlapping
  subproblem results to avoid recomputation (e.g. Fibonacci, knapsack).
- **BFS vs DFS**: BFS explores level by level (shortest path in unweighted
  graphs); DFS explores as deep as possible before backtracking.

## Reading Big O
O(1) constant, O(log n) logarithmic, O(n) linear, O(n log n) linearithmic,
O(n²) quadratic — describes how runtime/memory scales as input size grows,
not exact speed.`,
        cards: [
          ["What is the average time complexity of a hash map lookup?", "O(1) — constant time on average, though a poorly-distributed hash can degrade this to O(n) in the worst case."],
          ["When would you choose merge sort over quicksort?", "When you need a guaranteed O(n log n) worst case and stability (equal elements keep their relative order) — quicksort's worst case is O(n²) on adversarial input, though it's often faster in practice."],
          ["What's the difference between BFS and DFS?", "BFS explores level-by-level using a queue (good for shortest path in unweighted graphs); DFS explores as deep as possible before backtracking, using a stack or recursion."]
        ]
      }
    ]
  },
  {
    name: "Rust Fundamentals",
    notes: [
      {
        title: "Rust Core Concepts",
        tags: ["rust", "fundamentals"],
        content: `# Rust Core Concepts

## Structure
\`\`\`rust
fn main() {
    println!("Hello, world");
}
\`\`\`

## Ownership — Rust's defining feature
Every value has exactly one owner; when the owner goes out of scope, the
value is dropped (freed). This is checked at **compile time**, giving
memory safety with no garbage collector.

\`\`\`rust
let s1 = String::from("hello");
let s2 = s1;        // s1 is "moved" into s2; s1 is no longer valid
// println!("{}", s1); // compile error!

fn takes(s: &String) { println!("{}", s); } // borrow, doesn't take ownership
takes(&s2);
\`\`\`

## Types & structs
\`\`\`rust
struct Animal {
    name: String,
}

impl Animal {
    fn speak(&self) -> String {
        format!("{} makes a sound", self.name)
    }
}
\`\`\`

## Error handling
No exceptions — functions return \`Result<T, E>\` or \`Option<T>\`, and the
compiler forces you to handle the failure case:
\`\`\`rust
fn divide(a: f64, b: f64) -> Result<f64, String> {
    if b == 0.0 { return Err("divide by zero".into()); }
    Ok(a / b)
}
\`\`\`

## Why people reach for Rust
C/C++-level performance with compile-time memory safety (no null pointer
dereferences, no data races) — no garbage collector needed.

## Learn more
- [The Rust Book](https://doc.rust-lang.org/book/) — the official, excellent starting point
- [Rust by Example](https://doc.rust-lang.org/rust-by-example/) — learn via annotated code
- [Rustlings](https://github.com/rust-lang/rustlings) — small exercises to build habits`,
        cards: [
          ["What is Rust's ownership system?", "Every value has exactly one owner; when the owner goes out of scope the value is freed automatically — checked at compile time, giving memory safety without a garbage collector."],
          ["How does Rust handle errors instead of exceptions?", "Functions return Result<T, E> (or Option<T> for optional values), and the compiler forces callers to explicitly handle the error/None case."]
        ]
      }
    ]
  },
  {
    name: "C Fundamentals",
    notes: [
      {
        title: "C Core Concepts",
        tags: ["c", "fundamentals"],
        content: `# C Core Concepts

## Structure
\`\`\`c
#include <stdio.h>

int main() {
    printf("Hello, world\\n");
    return 0;
}
\`\`\`

## Manual memory management
\`\`\`c
int x = 5;                    // stack, auto-freed
int* p = malloc(sizeof(int)); // heap, YOU must free it
*p = 5;
free(p);                      // forgetting this = memory leak
\`\`\`
There's no garbage collector and no built-in bounds checking — this is why
C is fast but also why bugs like buffer overflows and use-after-free exist.

## Pointers
\`\`\`c
int a = 10;
int* ptr = &a;   // ptr holds the address of a
*ptr = 20;       // dereference: a is now 20
\`\`\`
Pointers are central to C: arrays, strings, and function parameters (pass by
value only — pointers simulate pass-by-reference) all lean on them.

## Structs
\`\`\`c
struct Point {
    int x;
    int y;
};
struct Point p1 = {1, 2};
\`\`\`

## Why C still matters
Operating systems, embedded systems, and most language runtimes themselves
are written in C (or C-like languages) — it maps closely to how hardware
actually works, with essentially no runtime overhead.

## Learn more
- [cppreference.com — C reference](https://en.cppreference.com/w/c) — precise language/library reference
- [Learn-C.org](https://www.learn-c.org/) — free interactive tutorial
- [The C Programming Language (K&R)](https://en.wikipedia.org/wiki/The_C_Programming_Language) — the classic book, still relevant`,
        cards: [
          ["Who is responsible for freeing memory allocated with malloc in C?", "The programmer — C has no garbage collector, so every malloc must be paired with a free or the memory leaks."],
          ["Why are pointers so central to C?", "C has no references or built-in objects — pointers are how you build arrays, strings, dynamic data structures, and simulate pass-by-reference to functions."]
        ]
      }
    ]
  },
  {
    name: "C# Fundamentals",
    notes: [
      {
        title: "C# Core Concepts",
        tags: ["csharp", "dotnet", "fundamentals"],
        content: `# C# Core Concepts

## Structure
\`\`\`csharp
using System;

class Program {
    static void Main() {
        Console.WriteLine("Hello, world");
    }
}
\`\`\`

## Types
Statically typed, runs on **.NET**. Value types (\`int\`, \`bool\`, \`struct\`) vs
reference types (\`class\`, \`string\`, arrays).
\`\`\`csharp
int age = 30;
string name = "Ada";
var items = new List<int> { 1, 2, 3 }; // var infers the type
\`\`\`

## Classes & interfaces
\`\`\`csharp
public interface IAnimal {
    string Speak();
}

public class Dog : IAnimal {
    public string Name { get; set; }
    public string Speak() => $"{Name} says Woof";
}
\`\`\`
Properties (\`{ get; set; }\`) are a C# staple — cleaner than writing manual
getter/setter methods.

## LINQ — C#'s standout feature
Query collections declaratively, similar to SQL:
\`\`\`csharp
var adults = people.Where(p => p.Age >= 18).OrderBy(p => p.Name);
\`\`\`

## Async
\`\`\`csharp
async Task<string> FetchDataAsync() {
    var response = await httpClient.GetStringAsync(url);
    return response;
}
\`\`\`

## Learn more
- [Microsoft Learn: C#](https://learn.microsoft.com/en-us/dotnet/csharp/) — official, comprehensive docs
- [.NET interactive tutorials](https://dotnet.microsoft.com/en-us/learn/csharp) — free, in-browser
- [C# language reference](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/) — precise syntax reference`,
        cards: [
          ["What does LINQ let you do in C#?", "Query and transform collections declaratively (filter, sort, project) using SQL-like syntax, e.g. people.Where(p => p.Age >= 18).OrderBy(p => p.Name)."],
          ["What's the difference between a value type and a reference type in C#?", "Value types (int, bool, struct) hold their data directly and are copied on assignment; reference types (class, string, arrays) hold a reference to data on the heap, so assignment copies the reference, not the data."]
        ]
      }
    ]
  },
  {
    name: "PHP Fundamentals",
    notes: [
      {
        title: "PHP Core Concepts",
        tags: ["php", "fundamentals", "web"],
        content: `# PHP Core Concepts

## Structure
PHP is embedded directly into HTML, or run as a script:
\`\`\`php
<?php
echo "Hello, world";
?>
\`\`\`

## Variables & types
\`\`\`php
$age = 30;             // all variables start with $
$name = "Ada";
$items = [1, 2, 3];    // array (also used as maps: ["key" => "value"])
\`\`\`

## Functions
\`\`\`php
function greet($name, $greeting = "Hello") {
    return "$greeting, $name!"; // double-quoted strings interpolate variables
}
\`\`\`

## Classes
\`\`\`php
class Animal {
    public string $name;
    public function __construct(string $name) { $this->name = $name; }
    public function speak(): string { return "{$this->name} makes a sound"; }
}
\`\`\`

## Why PHP is still everywhere
It powers a huge share of the web (WordPress alone runs a large fraction of
all websites) — designed specifically for generating dynamic HTML per
request, with a very low barrier to deploying a working site.

## Modern PHP
Modern PHP (8.x) has type declarations, enums, and match expressions — quite
different from the loosely-typed PHP of the 2000s. Frameworks like
**Laravel** and **Symfony** are the standard way to build serious apps now.

## Learn more
- [PHP Manual](https://www.php.net/manual/en/) — official, very thorough reference
- [PHP: The Right Way](https://phptherightway.com/) — modern best-practices guide
- [Laravel documentation](https://laravel.com/docs) — if you go the framework route`,
        cards: [
          ["How does PHP typically run, compared to Python or Node?", "It's traditionally embedded in HTML and executed per-request by a web server (e.g. via PHP-FPM), designed specifically for generating dynamic web pages."],
          ["What are two popular modern PHP frameworks?", "Laravel and Symfony — both bring structure (routing, ORM, templating) to PHP web development."]
        ]
      }
    ]
  },
  {
    name: "Ruby Fundamentals",
    notes: [
      {
        title: "Ruby Core Concepts",
        tags: ["ruby", "fundamentals"],
        content: `# Ruby Core Concepts

## Structure
\`\`\`ruby
puts "Hello, world"
\`\`\`

## Everything is an object
Even integers and \`nil\` are objects with methods — Ruby leans hard into
pure object-orientation and readable, expressive syntax.
\`\`\`ruby
5.times { |i| puts i }
"hello".upcase        # => "HELLO"
\`\`\`

## Variables & blocks
\`\`\`ruby
name = "Ada"
items = [1, 2, 3]

items.each do |item|
  puts item
end
\`\`\`
Blocks (\`do...end\` or \`{ }\`) — chunks of code passed to methods — are a
Ruby idiom used constantly, especially with collection methods.

## Classes
\`\`\`ruby
class Animal
  def initialize(name)
    @name = name  # instance variable
  end

  def speak
    "#{@name} makes a sound"
  end
end
\`\`\`

## Why Ruby
Optimized for programmer happiness and readability — famous for **Ruby on
Rails**, the framework that popularized "convention over configuration" and
heavily influenced how web frameworks are designed today.

## Learn more
- [Ruby official docs](https://www.ruby-lang.org/en/documentation/) — official documentation hub
- [Try Ruby](https://try.ruby-lang.org/) — interactive, in-browser introduction
- [Ruby on Rails guides](https://guides.rubyonrails.org/) — if you're headed toward web dev`,
        cards: [
          ["What does 'everything is an object' mean in Ruby?", "Even primitives like integers, strings, and nil are objects with their own methods — e.g. 5.times {...} calls a method on the integer 5."],
          ["What is a Ruby block?", "A chunk of code passed to a method, written with do...end or { }, commonly used with collection methods like each — a core Ruby idiom."]
        ]
      }
    ]
  },
  {
    name: "Swift Fundamentals",
    notes: [
      {
        title: "Swift Core Concepts",
        tags: ["swift", "ios", "fundamentals"],
        content: `# Swift Core Concepts

## Structure
\`\`\`swift
print("Hello, world")
\`\`\`

## Optionals — Swift's standout safety feature
A value can be explicitly marked as "might be absent," and the compiler
forces you to handle that case before using it:
\`\`\`swift
var name: String? = nil       // optional: String or nil
if let unwrapped = name {
    print(unwrapped)          // only runs if name isn't nil
}
let safe = name ?? "default"  // nil-coalescing
\`\`\`
This eliminates a huge class of null-pointer crashes common in other
languages.

## Types & variables
\`\`\`swift
let age: Int = 30       // let = constant
var score = 0            // var = mutable, type inferred
let items: [Int] = [1, 2, 3]
\`\`\`

## Structs & classes
Swift favors **structs** (value types, copied on assignment) over classes
for most data models, reserving classes for when reference semantics or
inheritance are actually needed.
\`\`\`swift
struct Animal {
    let name: String
    func speak() -> String { "\\(name) makes a sound" }
}
\`\`\`

## Why Swift
Built by Apple for iOS/macOS development — modern, safe-by-default syntax
that replaced Objective-C as the primary Apple platform language.

## Learn more
- [The Swift Programming Language (official book)](https://docs.swift.org/swift-book/) — free, official, thorough
- [Swift.org documentation](https://www.swift.org/documentation/) — official docs hub
- [Hacking with Swift](https://www.hackingwithswift.com/) — well-known free tutorials`,
        cards: [
          ["What problem do Swift optionals solve?", "They make it explicit in the type system when a value might be absent (nil), and force the compiler to check that you've handled that case before use — preventing a huge class of null-pointer crashes."],
          ["Why does Swift favor structs over classes for most data models?", "Structs are value types (copied on assignment, no shared mutable state), which avoids a whole category of bugs from unexpected shared references — classes are reserved for cases that truly need reference semantics or inheritance."]
        ]
      }
    ]
  },
  {
    name: "Kotlin Fundamentals",
    notes: [
      {
        title: "Kotlin Core Concepts",
        tags: ["kotlin", "android", "fundamentals"],
        content: `# Kotlin Core Concepts

## Structure
\`\`\`kotlin
fun main() {
    println("Hello, world")
}
\`\`\`

## Null safety
Like Swift, Kotlin bakes null-checking into the type system:
\`\`\`kotlin
var name: String = "Ada"        // can never be null
var maybeName: String? = null   // must opt in to nullability with ?
println(maybeName?.length)      // safe call: null if maybeName is null
println(maybeName?.length ?: 0) // elvis operator: default if null
\`\`\`

## Types & variables
\`\`\`kotlin
val age = 30          // val = immutable (preferred default)
var score = 0         // var = mutable
val items = listOf(1, 2, 3)
\`\`\`

## Classes & data classes
\`\`\`kotlin
class Animal(val name: String) {
    fun speak() = "$name makes a sound"
}

data class Point(val x: Int, val y: Int) // auto-generates equals/hashCode/toString
\`\`\`

## Interop with Java
Kotlin compiles to the same JVM bytecode as Java and can call Java code (and
vice versa) directly — it's Google's preferred language for Android, adopted
as a safer, more concise alternative to Java on the same platform.

## Learn more
- [Kotlin docs](https://kotlinlang.org/docs/home.html) — official, well-organized documentation
- [Kotlin Playground](https://play.kotlinlang.org/) — try code in the browser
- [Android Kotlin fundamentals](https://developer.android.com/courses/android-basics-compose/course) — if targeting Android`,
        cards: [
          ["How does Kotlin's type system handle null safety?", "Types are non-nullable by default; a variable must be explicitly marked nullable with ? (e.g. String?), and the compiler forces safe-call (?.) or default (?:) handling before use."],
          ["Why is Kotlin popular for Android development?", "It compiles to the same JVM bytecode as Java and interoperates with it directly, while being more concise and null-safe — Google made it the preferred language for Android."]
        ]
      }
    ]
  },
  {
    name: "Dart Fundamentals",
    notes: [
      {
        title: "Dart Core Concepts",
        tags: ["dart", "flutter", "fundamentals"],
        content: `# Dart Core Concepts

## Structure
\`\`\`dart
void main() {
    print("Hello, world");
}
\`\`\`

## Types & variables
\`\`\`dart
int age = 30;
var name = "Ada";        // type inferred
final score = 0;         // can be set once
const pi = 3.14159;      // compile-time constant
List<int> items = [1, 2, 3];
\`\`\`

## Null safety
Dart uses sound null safety, similar to Kotlin/Swift:
\`\`\`dart
String? maybeName;             // nullable
String greeting = maybeName ?? "Hello"; // default if null
\`\`\`

## Classes
\`\`\`dart
class Animal {
    String name;
    Animal(this.name);           // shorthand constructor
    String speak() => "$name makes a sound";
}
\`\`\`

## Why Dart
Dart itself is a fairly conventional, easy-to-learn language — its real
draw is **Flutter**, Google's UI toolkit for building natively-compiled
apps for mobile, web, and desktop from one codebase.

## Learn more
- [Dart language tour](https://dart.dev/language) — official, concise language overview
- [Dart docs](https://dart.dev/guides) — official documentation hub
- [Flutter documentation](https://docs.flutter.dev/) — if you're learning Dart for Flutter`,
        cards: [
          ["What is Dart primarily known for being used with?", "Flutter — Google's UI toolkit for building natively-compiled apps for mobile, web, and desktop from a single codebase."],
          ["What's the difference between final and const in Dart?", "final can be set once at runtime (e.g. computed from a function call); const must be a compile-time constant, known before the program even runs."]
        ]
      }
    ]
  },
  {
    name: "Scala Fundamentals",
    notes: [
      {
        title: "Scala Core Concepts",
        tags: ["scala", "functional", "jvm", "fundamentals"],
        content: `# Scala Core Concepts

## Structure
\`\`\`scala
@main def hello(): Unit =
  println("Hello, world")
\`\`\`

## Blending OOP and functional programming
Scala runs on the JVM (interoperable with Java) but is built around
functional idioms: immutability by default, first-class functions, and
pattern matching.
\`\`\`scala
val age = 30          // val = immutable (preferred)
var score = 0         // var = mutable

val doubled = List(1, 2, 3).map(n => n * 2) // [2, 4, 6]
\`\`\`

## Pattern matching
\`\`\`scala
def describe(x: Int): String = x match
  case 0 => "zero"
  case n if n < 0 => "negative"
  case _ => "positive"
\`\`\`
More powerful than a typical switch statement — can match on shape, type,
and conditions (guards) at once.

## Case classes
\`\`\`scala
case class Point(x: Int, y: Int) // immutable, auto equals/hashCode/toString
\`\`\`

## Why Scala
Popular for data engineering (Apache Spark is written in Scala) and for
teams that want strong typing with functional programming patterns while
staying on the JVM.

## Learn more
- [Tour of Scala](https://docs.scala-lang.org/tour/tour-of-scala.html) — official, concise overview
- [Scala documentation](https://docs.scala-lang.org/) — official docs hub
- [Scala Exercises](https://www.scala-exercises.org/) — free interactive exercises`,
        cards: [
          ["What paradigm does Scala blend on top of the JVM?", "Object-oriented and functional programming — immutability by default, first-class functions, and pattern matching, while staying interoperable with Java."],
          ["What is a major real-world system written in Scala?", "Apache Spark, the widely-used distributed data processing engine — one reason Scala is common in data engineering."]
        ]
      }
    ]
  },
  {
    name: "R Fundamentals",
    notes: [
      {
        title: "R Core Concepts",
        tags: ["r", "statistics", "data-science", "fundamentals"],
        content: `# R Core Concepts

## Structure
\`\`\`r
print("Hello, world")
\`\`\`

## Built for statistics & data
R's core data structures are designed around tabular/statistical data:
\`\`\`r
x <- c(1, 2, 3, 4)          # vector
df <- data.frame(name = c("Ada", "Bo"), age = c(30, 25)) # data frame (table)
mean(x)                     # 2.5
\`\`\`
\`<-\` is the traditional assignment operator (\`=\` also works).

## Vectorized operations
Operations apply element-wise across whole vectors without explicit loops:
\`\`\`r
y <- x * 2        # [2, 4, 6, 8] — no loop needed
z <- x[x > 2]     # filter: [3, 4]
\`\`\`

## Functions
\`\`\`r
square <- function(n) n^2
sapply(x, square)   # apply a function across a vector
\`\`\`

## The tidyverse
A widely-used collection of R packages (\`dplyr\`, \`ggplot2\`, \`tidyr\`) that
provide a consistent, readable syntax for data manipulation and
visualization — most modern R data work uses these rather than base R alone.

## Why R
Purpose-built for statistical computing and data visualization; still a
top choice in academia, biostatistics, and any field where statistical
rigor matters more than general-purpose programming.

## Learn more
- [R for Data Science](https://r4ds.hadley.nz/) — free, excellent, tidyverse-focused book
- [CRAN documentation](https://cran.r-project.org/manuals.html) — official manuals
- [RStudio Education](https://education.rstudio.com/) — structured learning paths`,
        cards: [
          ["What is R primarily designed for?", "Statistical computing and data visualization — its core data structures (vectors, data frames) are built around tabular and statistical data."],
          ["What is the tidyverse?", "A widely-used collection of R packages (dplyr, ggplot2, tidyr, etc.) that provide a consistent, readable approach to data manipulation and visualization."]
        ]
      }
    ]
  },
  {
    name: "Haskell Fundamentals",
    notes: [
      {
        title: "Haskell Core Concepts",
        tags: ["haskell", "functional", "fundamentals"],
        content: `# Haskell Core Concepts

## Structure
\`\`\`haskell
main :: IO ()
main = putStrLn "Hello, world"
\`\`\`

## Pure functional programming
Functions have no side effects — the same input always produces the same
output, and "impure" actions (I/O, mutation) are tracked explicitly in the
type system via \`IO\`.
\`\`\`haskell
double :: Int -> Int
double x = x * 2
\`\`\`

## Immutability & no loops
There's no mutable state or traditional for/while loops — recursion and
higher-order functions (map, filter, fold) do the work:
\`\`\`haskell
doubled = map (*2) [1, 2, 3]        -- [2, 4, 6]
evens = filter even [1, 2, 3, 4]    -- [2, 4]
total = foldr (+) 0 [1, 2, 3]       -- 6
\`\`\`

## Strong static typing & inference
\`\`\`haskell
add :: Int -> Int -> Int
add x y = x + y
\`\`\`
Types are inferred but can always be stated explicitly; the compiler is
famously strict — if it compiles, a huge class of bugs is already ruled out.

## Why learn Haskell
Even if you never use it professionally, Haskell reshapes how you think
about functions, immutability, and types — concepts like map/filter/reduce,
monads (used in Promises/Result types elsewhere), and pure functions in
other languages trace back to ideas Haskell popularized.

## Learn more
- [Learn You a Haskell](http://learnyouahaskell.com/) — the famous free, friendly introduction
- [Haskell documentation](https://www.haskell.org/documentation/) — official docs hub
- [Haskell Wiki](https://wiki.haskell.org/) — community reference`,
        cards: [
          ["What does 'pure' mean for a Haskell function?", "It has no side effects — given the same input it always returns the same output, with no hidden state mutation or I/O; impure actions are tracked explicitly via the IO type."],
          ["How does Haskell handle repetition without traditional loops?", "Through recursion and higher-order functions like map, filter, and fold, operating on immutable data rather than mutating a loop variable."]
        ]
      }
    ]
  },
  {
    name: "Elixir Fundamentals",
    notes: [
      {
        title: "Elixir Core Concepts",
        tags: ["elixir", "functional", "concurrency", "fundamentals"],
        content: `# Elixir Core Concepts

## Structure
\`\`\`elixir
IO.puts("Hello, world")
\`\`\`

## Runs on the Erlang VM (BEAM)
Elixir compiles to BEAM bytecode, inheriting Erlang's legendary track
record for building fault-tolerant, massively concurrent systems (phone
switches, WhatsApp's backend, etc.).

## Immutability & pattern matching
\`\`\`elixir
age = 30
{status, message} = {:ok, "done"}   # pattern matching on a tuple

case status do
  :ok -> IO.puts(message)
  :error -> IO.puts("failed")
end
\`\`\`
Variables are immutable — "rebinding" \`age = 31\` creates a new binding
rather than mutating the original.

## Processes — Elixir's concurrency model
Lightweight, isolated processes (not OS threads) that communicate only via
message passing — this is what makes BEAM systems so resilient:
\`\`\`elixir
pid = spawn(fn -> IO.puts("running concurrently") end)
send(pid, {:hello, self()})
\`\`\`
If one process crashes, it doesn't take down the whole system — supervisors
restart failed processes automatically ("let it crash" philosophy).

## Why Elixir
Built for systems that must stay up: chat backends, real-time apps,
telecom — anywhere massive concurrency and fault tolerance matter more than
raw single-threaded speed.

## Learn more
- [Elixir official getting started guide](https://elixir-lang.org/getting-started/introduction.html) — the canonical first read
- [Elixir docs](https://elixir-lang.org/docs.html) — official documentation hub
- [Elixir School](https://elixirschool.com/en) — free, community-run lessons`,
        cards: [
          ["What VM does Elixir run on, and why does that matter?", "The Erlang VM (BEAM), which inherits Erlang's track record for fault-tolerant, massively concurrent systems — this is why Elixir is popular for chat backends and real-time apps."],
          ["What is Elixir's 'let it crash' philosophy?", "Rather than defensively catching every possible error, isolated processes are allowed to crash, and supervisors automatically restart them — keeping the overall system resilient without exhaustive error handling everywhere."]
        ]
      }
    ]
  },
  {
    name: "Bash & Shell Scripting",
    notes: [
      {
        title: "Bash Scripting Essentials",
        tags: ["bash", "shell", "cli", "fundamentals"],
        content: `# Bash Scripting Essentials

## Structure
\`\`\`bash
#!/bin/bash
echo "Hello, world"
\`\`\`
The \`#!/bin/bash\` "shebang" line tells the OS which interpreter to run the
script with.

## Variables
\`\`\`bash
name="Ada"
echo "Hello, $name"    # no spaces around = when assigning
readonly PI=3.14159
\`\`\`

## Control flow
\`\`\`bash
if [ "$name" == "Ada" ]; then
    echo "Match"
elif [ -z "$name" ]; then
    echo "Empty"
else
    echo "No match"
fi

for file in *.txt; do
    echo "$file"
done
\`\`\`

## Pipes & redirection — the Unix philosophy in practice
\`\`\`bash
cat file.txt | grep "error" | wc -l   # count lines containing "error"
echo "log entry" >> app.log            # append to a file
command 2>&1                           # redirect stderr to stdout
\`\`\`
Small, focused commands chained together (\`|\`) is the core Unix idea Bash
scripting builds on.

## Common utilities worth knowing
\`grep\` (search text), \`sed\`/\`awk\` (text processing), \`find\` (locate files),
\`curl\` (HTTP requests), \`xargs\` (build commands from input).

## Why learn shell scripting
It's the glue for automating repetitive dev tasks, CI/CD pipelines, and
server administration — even a little fluency saves enormous time.

## Learn more
- [Bash manual (GNU)](https://www.gnu.org/software/bash/manual/bash.html) — official, complete reference
- [Learn Shell](https://www.learnshell.org/) — free interactive lessons
- [ShellCheck](https://www.shellcheck.net/) — lints your scripts for common mistakes`,
        cards: [
          ["What does the #!/bin/bash line at the top of a script do?", "It's a 'shebang' that tells the operating system which interpreter (bash, in this case) should execute the script."],
          ["What does the pipe operator | do in a shell command?", "It sends the output of one command as input to the next, letting you chain small focused commands together, e.g. cat file.txt | grep error | wc -l."]
        ]
      }
    ]
  },
  {
    name: "HTML & CSS",
    notes: [
      {
        title: "HTML & CSS Fundamentals",
        tags: ["html", "css", "web", "fundamentals"],
        content: `# HTML & CSS Fundamentals

## HTML — structure
\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <title>My Page</title>
  </head>
  <body>
    <h1>Hello, world</h1>
    <p>A paragraph with a <a href="https://example.com">link</a>.</p>
  </body>
</html>
\`\`\`
HTML describes the *structure and meaning* of content — use semantic tags
(\`<nav>\`, \`<article>\`, \`<button>\`) rather than generic \`<div>\`s wherever a
meaningful one exists; it helps accessibility and SEO.

## CSS — presentation
\`\`\`css
h1 {
  color: #333;
  font-size: 2rem;
}
.card {
  display: flex;
  padding: 16px;
  border-radius: 8px;
}
\`\`\`

## The box model
Every element is a box: \`content\` → \`padding\` → \`border\` → \`margin\`
(inside to outside). Most layout bugs trace back to misunderstanding this.

## Layout: Flexbox & Grid
\`\`\`css
.row { display: flex; justify-content: space-between; }
.grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 16px; }
\`\`\`
**Flexbox** is best for one-dimensional layouts (a row or column); **Grid**
is best for two-dimensional layouts (rows and columns together).

## Responsive design
\`\`\`css
@media (max-width: 600px) {
  .row { flex-direction: column; }
}
\`\`\`
Media queries adapt layout to screen size — essential since most web
traffic is now mobile.

## Learn more
- [MDN HTML docs](https://developer.mozilla.org/en-US/docs/Web/HTML) — official reference
- [MDN CSS docs](https://developer.mozilla.org/en-US/docs/Web/CSS) — official reference
- [web.dev/learn](https://web.dev/learn) — free, structured Google-built courses
- [CSS-Tricks](https://css-tricks.com/) — practical guides (esp. the Flexbox/Grid cheat sheets)`,
        cards: [
          ["What are the four layers of the CSS box model, from inside to outside?", "Content, padding, border, margin."],
          ["When would you use Flexbox vs CSS Grid?", "Flexbox for one-dimensional layouts (a single row or column); Grid for two-dimensional layouts where you need to control rows and columns together."]
        ]
      }
    ]
  },
  {
    name: "Julia Fundamentals",
    notes: [
      {
        title: "Julia Core Concepts",
        tags: ["julia", "data-science", "scientific-computing", "fundamentals"],
        content: `# Julia Core Concepts

## Structure
\`\`\`julia
println("Hello, world")
\`\`\`

## Designed to solve the "two-language problem"
Most data science stacks prototype in a slow, easy language (Python/R) then
rewrite hot paths in a fast one (C/C++) for production. Julia aims to be
both easy to write **and** fast enough to skip the rewrite, via
just-in-time (JIT) compilation to native machine code.

## Types & multiple dispatch
\`\`\`julia
age = 30                 # type inferred
function speak(name::String)
    println("$name makes a sound")
end
\`\`\`
Julia's standout feature is **multiple dispatch**: which method runs is
chosen based on the types of *all* arguments, not just the first (unlike
typical OOP single dispatch) — this makes generic, composable code natural.

## Arrays & vectorized math
\`\`\`julia
x = [1, 2, 3, 4]
y = x .* 2          # broadcast (element-wise) multiply: [2, 4, 6, 8]
sum(x) / length(x)  # mean
\`\`\`
The \`.\` before an operator broadcasts it element-wise across an array.

## Why Julia
Popular in scientific computing, numerical simulation, and increasingly
machine learning research where Python's speed becomes a real bottleneck —
Julia code can approach C-level performance while reading like Python.

## Learn more
- [Julia documentation](https://docs.julialang.org/en/v1/) — official, comprehensive docs
- [Julia Academy](https://juliaacademy.com/) — free official courses
- [julialang.org/learning](https://julialang.org/learning/) — curated learning resources`,
        cards: [
          ["What is the 'two-language problem' Julia was designed to solve?", "Prototyping in an easy but slow language (like Python) and then rewriting performance-critical parts in a fast language (like C) for production — Julia aims to be fast enough to skip that rewrite."],
          ["What is multiple dispatch in Julia?", "The method that runs is chosen based on the types of all the arguments, not just the first — unlike typical single-dispatch OOP, which lets you write more generic, composable code."]
        ]
      }
    ]
  },
  {
    name: "Web Development Roadmap",
    notes: [
      {
        title: "Frontend → Full-Stack Roadmap",
        tags: ["roadmap", "web-dev", "career"],
        content: `# Frontend → Full-Stack Roadmap

## 1. Foundations
- HTML (semantic tags, forms, accessibility)
- CSS (flexbox, grid, responsive design)
- JavaScript fundamentals (see the JS notes in this notebook)

## 2. Frontend framework
Pick one: **React** (most jobs), Vue, or Svelte. Learn: components, props/state,
hooks, routing, fetching data, forms.

## 3. Tooling
- Package managers (npm/pnpm), bundlers (Vite/Webpack, mostly abstracted now)
- Git & GitHub
- Browser DevTools (network tab, console, performance profiling)

## 4. Backend basics
- A server-side language/runtime (Node.js, Python, Go, etc.)
- REST API design; later, GraphQL if relevant
- Authentication (sessions vs JWT vs OAuth)

## 5. Databases
- SQL fundamentals (see the SQL notes) with Postgres/MySQL
- An ORM (Prisma, SQLAlchemy, etc.)
- When to reach for NoSQL (MongoDB) vs relational

## 6. Deployment & DevOps basics
- Hosting (Vercel, Railway, a VPS)
- Environment variables, CI/CD basics
- HTTPS, domains, basic monitoring/logging

## 7. Beyond the fundamentals
- Testing (unit, integration, e2e with Playwright/Cypress)
- Performance (caching, lazy loading, image optimization)
- Accessibility (a11y) and SEO basics

## How to actually learn this
Build real projects at each stage rather than tutorial-hopping — a small
full-stack app (like this notes app!) touches nearly every layer above.`
      }
    ]
  },
  {
    name: "AI / ML Engineer Roadmap",
    notes: [
      {
        title: "AI/ML Engineer Roadmap",
        tags: ["roadmap", "ai", "ml", "career"],
        content: `# AI / ML Engineer Roadmap

## 1. Math foundations
- Linear algebra (vectors, matrices, eigenvalues)
- Calculus (derivatives, gradients, chain rule)
- Probability & statistics (distributions, Bayes' theorem)

## 2. Programming
- Python, plus NumPy, Pandas, Matplotlib
- Clean code habits — ML code still needs to be maintainable

## 3. Classical machine learning
- Supervised learning: regression, classification (see ML Fundamentals notes)
- Unsupervised learning: clustering, dimensionality reduction (PCA)
- Model evaluation: train/val/test splits, cross-validation, precision/recall,
  overfitting vs underfitting
- Library: scikit-learn

## 4. Deep learning
- Neural network basics: forward pass, backprop, activation functions
- Architectures: CNNs (images), RNNs/LSTMs (sequences, largely superseded),
  **Transformers** (the architecture behind modern LLMs)
- Framework: PyTorch (most common in research/industry) or TensorFlow

## 5. Specialize
Pick a track based on interest:
- **NLP / LLMs**: tokenization, embeddings, attention, fine-tuning, RAG
- **Computer vision**: object detection, segmentation, image generation
- **Reinforcement learning**: agents, reward functions, policy gradients

## 6. Applied / production skills
- Working with real, messy datasets (cleaning, feature engineering)
- Model deployment (serving via an API, batching, latency/cost tradeoffs)
- MLOps basics: experiment tracking, versioning data/models, monitoring drift
- Using foundation model APIs (Anthropic, OpenAI, Hugging Face) vs training
  your own — know when each makes sense

## Suggested order
Python → math as needed → scikit-learn/classical ML → deep learning
fundamentals → pick a specialization → build end-to-end projects.`
      }
    ]
  },
  {
    name: "Backend Developer Roadmap",
    notes: [
      {
        title: "Backend Developer Roadmap",
        tags: ["roadmap", "backend", "career"],
        content: `# Backend Developer Roadmap

## 1. Pick a language & learn it deeply
Node.js/TypeScript, Python, Go, and Java are all strong choices — depth in
one matters more than breadth across many at first.

## 2. Core backend concepts
- HTTP fundamentals: methods, status codes, headers, statelessness
- REST API design: resources, versioning, pagination, error formats
- Authentication & authorization: sessions, JWTs, OAuth2, RBAC

## 3. Databases
- Relational (SQL): schema design, normalization, indexes, transactions,
  ACID properties
- NoSQL: when a document/key-value store fits better (flexible schema,
  massive read/write scale)
- Caching: Redis for hot data, cache invalidation strategies

## 4. System design fundamentals
- Load balancing, horizontal vs vertical scaling
- Message queues (async processing, decoupling services)
- Rate limiting, idempotency, retries with backoff

## 5. Testing & reliability
- Unit, integration, and load testing
- Logging, metrics, and alerting (observability)
- Graceful error handling and fallback behavior

## 6. Infrastructure basics
- Docker (containerization)
- CI/CD pipelines
- Cloud basics (AWS/GCP/Azure) — compute, storage, managed databases

## 7. Security fundamentals
- Input validation, SQL injection, XSS prevention
- Secrets management, least-privilege access
- HTTPS/TLS basics

## How to practice
Build a real API with auth, a database, and at least one background job —
that combination hits most of the concepts above in one project.`
      }
    ]
  },
  {
    name: "System Design Fundamentals",
    notes: [
      {
        title: "System Design Basics",
        tags: ["system-design", "roadmap", "scalability"],
        content: `# System Design Basics

## Scaling
- **Vertical scaling**: bigger machine (more CPU/RAM). Simple but has a ceiling.
- **Horizontal scaling**: more machines behind a load balancer. Requires the
  app to be stateless (or externalize state to a shared store).

## Load balancing
Distributes traffic across servers (round robin, least connections, etc.),
enables horizontal scaling and failover if one server goes down.

## Caching
Store frequently-read data in a fast layer (Redis, CDN, in-memory) to avoid
hitting the database/origin every time. Key challenge: **cache invalidation**
— knowing when cached data has gone stale.

## Databases at scale
- **Replication**: copies of the database for read scaling and redundancy.
- **Sharding**: splitting data across multiple databases by some key (e.g.
  user ID range) to scale writes.
- **CAP theorem**: in a distributed system, you can only fully guarantee two
  of Consistency, Availability, and Partition tolerance at once.

## Async processing
Message queues (Kafka, RabbitMQ, SQS) let slow work (emails, video encoding)
happen in the background instead of blocking the user's request.

## CDNs
Cache static content (images, JS, CSS) at edge locations near users,
reducing latency and origin server load.

## A simple framework for design questions
1. Clarify requirements (scale, read/write ratio, consistency needs)
2. Estimate scale (users, requests/sec, storage)
3. Sketch a high-level architecture
4. Deep-dive the hardest part (usually the data model or a hot path)
5. Discuss tradeoffs, bottlenecks, and how to evolve it`,
        cards: [
          ["What's the difference between vertical and horizontal scaling?", "Vertical scaling makes one machine bigger (more CPU/RAM); horizontal scaling adds more machines behind a load balancer, which requires the app to be stateless."],
          ["What does the CAP theorem say?", "A distributed system can only fully guarantee two of Consistency, Availability, and Partition tolerance at the same time — partition tolerance is usually non-negotiable, so it's really a C vs A tradeoff."],
          ["What's the difference between database replication and sharding?", "Replication makes copies of the whole database for read scaling/redundancy; sharding splits the data itself across multiple databases to scale writes."]
        ]
      }
    ]
  }
];

async function main() {
  for (const folderSeed of DATA) {
    const folder = await prisma.folder.create({
      data: { name: folderSeed.name, color: nextColor() }
    });

    for (const noteSeed of folderSeed.notes) {
      const note = await prisma.note.create({
        data: {
          title: noteSeed.title,
          content: noteSeed.content,
          folderId: folder.id,
          tags: {
            create: await Promise.all(
              noteSeed.tags.map(async (name) => {
                const tag = await prisma.tag.upsert({
                  where: { name },
                  update: {},
                  create: { name }
                });
                return { tag: { connect: { id: tag.id } } };
              })
            )
          }
        }
      });

      for (const [front, back] of noteSeed.cards ?? []) {
        await prisma.flashcard.create({
          data: { noteId: note.id, front, back }
        });
      }
    }

    console.log(`Seeded "${folder.name}" (${folderSeed.notes.length} note(s))`);
  }

  const folderCount = await prisma.folder.count();
  const noteCount = await prisma.note.count();
  const cardCount = await prisma.flashcard.count();
  console.log(`\nDone: ${folderCount} folders, ${noteCount} notes, ${cardCount} flashcards.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
