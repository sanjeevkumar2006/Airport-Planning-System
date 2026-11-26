# ✈️ Airport Planning System – Intelligent Airport Operations Planner

> **"Plan Smarter. Fly Safer. Optimize Every Move."**

An educational, interactive, full-stack web application demonstrating three foundational Artificial Intelligence planning and search techniques in an airport operations domain:

1. **STRIPS** (Stanford Research Institute Problem Solver) – Forward state-space planning
2. **Goal-Stack Planning** – Backward-chaining (regression) planner with subgoal decomposition
3. **Uniform Cost Search (UCS)** – Cost-optimal search utilizing a min-heap priority queue

---

## 🌟 Key Features

### 1. 🧠 Core AI Planning Algorithms (Implemented from Scratch)
- **STRIPS Engine**:
  - Full state representation with predicates, preconditions, add effects, and delete effects.
  - Forward breadth-first state-space search with visited-set cycle prevention.
  - Interactive STRIPS domain and problem editor.
- **Goal-Stack Planning Engine**:
  - Dynamic LIFO stack handling goal conjunctions, atomic subgoals, and operators.
  - Backward regression decomposition with live visual stack snapshots at each push/pop/execution step.
- **Uniform Cost Search (UCS)**:
  - Custom binary min-heap priority queue ordered strictly by cumulative cost $g(n)$.
  - Frontier expansion tracking, best-cost state updates, and guaranteed lowest-cost optimal path output.

### 2. 🛩️ Interactive Modules & Visualizations
- **Interactive Airport 2D Environment Simulator**:
  - Live SVG top-down airport visualization featuring terminals, gates (A, B, C), runways, taxiways, fuel stations, maintenance facilities, and clickable aircraft.
- **Unified Planning Workspace**:
  - Step-by-step interactive simulation controls: *Play*, *Pause*, *Step Forward*, *Execute All*, *Reset*, and speed slider.
- **Algorithm Comparison**:
  - Side-by-side benchmark comparing STRIPS, Goal-Stack, and UCS across total cost, action count, explored states, and execution time.
- **Prebuilt Operational Scenarios**:
  - Aircraft Departure Sequencing
  - Aircraft Arrival & Gate Allocation
  - Aircraft Refueling & Boarding
  - Multi-Aircraft Ground Operations
- **Interactive Quiz & Practice**:
  - Filterable by algorithm and difficulty (Beginner, Intermediate, Advanced) with instant explanations and score tracking.
- **Learning Center**:
  - Comprehensive theoretical documentation, pseudocode implementations, and mathematical comparisons.
- **Reports & Export**:
  - Export plans to JSON, search trajectories to CSV, and text-based operational summary reports.
- **Theme Support**:
  - Modern light and dark mode aviation-themed palette with Tailwind CSS.

---

## 🏗️ Architecture & Project Structure

```
airport-planning-system/
├── src/
│   ├── components/
│   │   └── layout/             # Sidebar, Header, and AppLayout
│   ├── features/
│   │   ├── landing/            # Landing page
│   │   ├── dashboard/          # Operations metrics & charts
│   │   ├── airport-simulator/  # Interactive 2D SVG airport
│   │   ├── strips/             # STRIPS editor & planner
│   │   ├── goal-stack/         # Goal-Stack visualizer & runner
│   │   ├── ucs/                # UCS frontier queue & search tree
│   │   ├── planning-workspace/ # Playback simulator
│   │   ├── comparison/         # Cross-algorithm benchmark
│   │   ├── scenarios/          # Prebuilt airport problem library
│   │   ├── learning/           # Educational learning center
│   │   ├── quiz/               # Interactive practice quiz
│   │   ├── reports/            # Audit history & exports
│   │   └── settings/           # Theme & local storage controls
│   ├── lib/
│   │   └── algorithms/         # Pure algorithmic implementations
│   │       ├── strips.ts       # Forward STRIPS state-space planner
│   │       ├── goalStack.ts    # Backward Goal-Stack planner
│   │       ├── ucs.ts          # Uniform Cost Search
│   │       └── priorityQueue.ts# Binary min-heap priority queue
│   ├── hooks/                  # Custom React hooks (useSimulation, useTheme)
│   ├── services/               # LocalStorage & export handlers
│   ├── data/                   # Prebuilt scenarios & quiz question bank
│   ├── types/                  # TypeScript interface definitions
│   ├── App.tsx                 # Client-side router configuration
│   └── main.tsx                # Entry point
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/sanjeevkumar2006/Airport-Planning-System.git
cd Airport-Planning-System
```

2. Install dependencies:
```bash
npm install
```

3. Launch the development server:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

4. Run Unit Tests:
```bash
npm test
```

5. Build for Production:
```bash
npm run build
```

---

## 🧪 Unit Testing

The repository includes a comprehensive Vitest test suite (`*.test.ts`) verifying:
- Valid precondition and effect evaluation in STRIPS.
- Subgoal decomposition and state progression in Goal-Stack planning.
- Strict ascending priority queue ordering and optimal lowest-cost path resolution in UCS.

---

## 📄 License
This project is open-source under the MIT License for educational and research purposes.
