
## Topics Covered

- What is JavaScript Runtime Environment?
- JavaScript Engine
  - Heap
  - Call Stack
- Web APIs
- Task Queue (Macrotask Queue)
- Microtask Queue
- Event Loop
- Execution Flow

---

# JavaScript Runtime Environment

- The **JavaScript Runtime Environment** provides everything needed for JavaScript code to execute.
- Consists of the JavaScript Engine and the host environment (e.g., browser).
- Coordinates code execution, memory management, and asynchronous operations.

### Components of JS Runtime

1. JavaScript Engine
   - Heap
   - Call Stack
2. Web APIs
3. Task Queue (Macrotask Queue)
4. Microtask Queue
5. Event Loop

### Reference Diagrams

![JavaScript Runtime Diagram 1](./js-runtime1.png)

![JavaScript Runtime Diagram 2](./js-runtime2.png)

![JavaScript Runtime Diagram 3](./js-runtime3.png)
---

## 1. JavaScript Engine

- Executes JavaScript code.
- Manages execution and memory.

![JavaScript Engine Diagram 1](./js-engine.png)

![JavaScript Engine Diagram 2](./js-engine2.png)

### Heap

- Memory area used for dynamically allocated data.
- Objects, arrays, functions, etc. are represented in Heap memory.
- Memory is managed automatically through Garbage Collection.

### Call Stack

- Tracks function execution using Execution Contexts.
- Executes synchronous code.
- Follows **LIFO (Last In, First Out)**.
- A function call pushes its Execution Context onto the Stack.
- When the function finishes, its Execution Context is removed.

---

## 2. Web APIs

- **Web APIs** are functionalities provided by the browser environment that JavaScript can access.
- JavaScript uses Web APIs to request operations that the JavaScript engine doesn't handle directly.
- The browser provides the underlying implementation to handle these operations.
- JavaScript continues executing other code while the browser handles asynchronous operations.

**Common Web APIs:**

| API | Purpose |
|---|---|
| Timer API | `setTimeout()`, `setInterval()` |
| Fetch API | Making network requests |
| DOM API | Accessing and manipulating HTML elements |
| Event API | Handling clicks, keyboard events, etc. |

**Example:**

```js
console.log("Start");

setTimeout(() => {
    console.log("Callback");
}, 1000);

console.log("End");
```

**Execution Flow:**

1. JavaScript calls `setTimeout()`.
2. The browser's Timer API registers and handles the timer.
3. JavaScript continues executing without waiting.
4. Once the timer expires, the callback becomes eligible for execution.
5. The callback waits until the Event Loop schedules it onto the Call Stack.

```text
JavaScript
    │
    │ Requests an operation
    ▼
Web API (Browser)
    │
    │ Handles the operation
    ▼
Operation Completed
    │
    ▼
Callback Queue
    │
    ▼
Event Loop
    │
    ▼
Call Stack
```

> **Important:** JavaScript executes the code, while Web APIs provide additional browser capabilities and handle the operations requested by JavaScript.

---

## 3. Microtask Queue

- Holds callbacks scheduled as **microtasks**.
- Microtasks execute after the current synchronous code/task finishes and the Call Stack becomes empty.
- The Event Loop prioritizes microtasks over the next Task Queue task.
- The queue is completely drained before moving to the next task.

**Examples:**

- Promise callbacks: `.then()`, `.catch()`, `.finally()`
- `queueMicrotask()`
- `async/await` — code that continues after `await`
- Mutation Observer callbacks (`MutationObserver`)

---

## 4. Task Queue (Macrotask Queue)

- Holds callbacks waiting for execution after their asynchronous operations complete.
- Callbacks are scheduled from sources such as Web APIs.
- The Event Loop selects a task when the Call Stack is empty and microtasks have been processed.

**Examples:**

- `setTimeout()`
- `setInterval()`
- DOM events
- Other scheduled browser tasks

---

## 5. Event Loop

![Event Loop Diagram](./event-loop.gif)

- The **Event Loop** coordinates synchronous code execution and asynchronous callbacks.
- Synchronous code executes first on the **Call Stack**.
- Asynchronous operations are handled by the appropriate environment (e.g., Web APIs), and their callbacks are placed into the appropriate queues when ready.
- The Event Loop checks whether the Call Stack is empty and schedules eligible callbacks for execution.
- It allows JavaScript to handle asynchronous operations without blocking the main thread while waiting.
- **The Event Loop doesn't execute callbacks itself. It coordinates when callbacks can be executed by allowing them to enter the Call Stack when it is available.**

**Basic Flow:**

```text
Synchronous Code
      ↓
Call Stack
      ↓
Async Operation → Web APIs
                      ↓
                Callback Queue
                      ↓
                  Event Loop
                      ↓
              Call Stack (Empty?)
                      ↓
               Callback Executes
```

> **Important:** Asynchronous callbacks don't interrupt synchronous code. Synchronous code finishes first, and callbacks execute later when the Call Stack is available.

---

## 6. Overall Execution Flow

```text
            JAVASCRIPT RUNTIME ENVIRONMENT
                         │
             ┌───────────┴───────────┐
             │                       │
      JAVASCRIPT ENGINE        BROWSER / HOST
             │                       │
       ┌─────┴─────┐                 │
       │           │                 │
      HEAP     CALL STACK       ┌────▼─────┐
    (Memory)   (Execution)      │ WEB APIs │
       │           │            │          │
       │           │            │ Timers   │
       │           │            │ Fetch    │
       │           │            │ DOM      │
       │           │            │ Events   │
       │           │            └────┬─────┘
       │           │                 │
       │           │          Operation Complete
       │           │                 │
       │           │        ┌────────┴────────┐
       │           │        │                 │
       │           │   MICROTASK QUEUE    TASK QUEUE
       │           │    (Promises)       (Timers, Events)
       │           │        │                 │
       └───────────┴────────┴─────────┬───────┘
                                      │
                                 EVENT LOOP
                                      │
                                      ▼
                                  CALL STACK
                                      │
                                   Execution
```

### Execution Order

```text
Synchronous Operation
      ↓
Call Stack
      ↓
Operation Executes
      ↓
Async Operation
      ↓
Appropriate Runtime Mechanism
(Web APIs / Promise Mechanism / etc.)
      ↓
Callback Scheduled into Appropriate Queue
(Microtask Queue / Task Queue)
      ↓
Event Loop
      ↓
Call Stack
      ↓
Operation Executes
```

> **Caution:** So your understanding is correct: Microtask callbacks don't necessarily pass through Web APIs; they can be scheduled directly into the Microtask Queue by the runtime's mechanisms.

> **Important:**
>
> - Synchronous code executes first.
> - Microtasks execute before the next task.
> - The Event Loop coordinates execution; it does not execute callbacks itself.
> - Heap and Call Stack are components of the JavaScript Engine, not steps in the asynchronous flow.
> - JavaScript executes on one main thread at a time, while the browser can handle other operations outside that thread.

---

## Key Summary

| Component | Purpose |
|---|---|
| JavaScript Engine | Executes JavaScript |
| Heap | Stores dynamically allocated memory |
| Call Stack | Tracks function execution |
| Web APIs | Browser-provided functionalities |
| Microtask Queue | Holds microtasks |
| Task Queue | Holds scheduled tasks |
| Event Loop | Coordinates execution |
