# LINE ORDER – C++ CODING CHALLENGE

An interactive **3D educational web game** built for **Classes 6–8** students to learn C++ fundamentals through drag-and-drop coding puzzles inside a futuristic 3D coding laboratory.

## Live Links
- **GitHub Repository:** https://github.com/prathamdisahu-cyber/Line-Order-C-
- **Live Website (Vercel):** *Deployment pending Vercel authorization — see deployment section below*

## Features
- **3D Futuristic Coding Laboratory (Three.js):** Dual-monitor workstation with live scrolling C++ displays, stylized animated 3D Student & Teacher (Coach Byte) characters, floating C++ symbols, ambient code particles, and 3D celebration confetti.
- **All 15 Levels Unlocked Immediately:** Jump into any level in any order with unlimited attempts, unlimited replays, and zero lock prerequisites.
- **Smooth Drag-and-Drop + Touch Support:** Drag blocks from the shuffled tray into numbered workspace slots, swap positions, click `✕` to remove, or tap/click to place on desktop and touchscreen devices.
- **JavaScript-Based C++ Validation & Output Simulator:** Transparent *JS-Simulated C++ Lab Engine* that checks `#include <iostream>`, `using namespace std;`, `int main()`, brace matching, variable declaration order, `if-else`, `for` loops, `cout`, and `return 0;` placement with realistic terminal output preview.
- **Unlimited Learning Helpers:**
  - Step-by-step progressive hints + live slot-by-slot tips
  - **Show Solution** viewer with optional workspace auto-fill
  - **Shuffle Blocks** button
  - **Line-by-Line Code Explanation** modal after every completed level
- **3 Special Game Modes:**
  - **Speed Challenge** (60s speed bonus window with unlimited completion time)
  - **Broken Code Mission** (debug and repair scrambled code inside the workspace)
  - **Boss Level** (15-block multi-concept C++ challenge)
- **Integrated C++ Error Solver:**
  - Interactive debugging panel directly inside the game (`ERROR SOLVER` button in HUD, Home, and Gameplay)
  - Detects 10 common C++ errors (missing semicolons, missing brackets, invalid variable names, undeclared variables, wrong data types, missing headers, `cout` errors, wrong operators, `if-else` syntax, and loop syntax)
  - Color-coded line highlighting (**Red** = Error, **Yellow** = Hint, **Green** = Corrected)
  - Three help options (**Show Hint**, **Explain Error**, **Show Solution**) + **15 Progressive Debugging Challenges** + future-mistake prevention tips
- **Progress Dashboard & Persistence:** Saves completed levels, best scores, 3-star ratings, achievement badges, and audio/voice settings in `localStorage`.
- **Web Audio + Optional English Voice Coach:** Procedural synth background music, interactive sound effects, volume sliders, voice mute toggle, and Fullscreen mode.

## Technologies Used
- **HTML5** & **CSS3** (responsive glassmorphic gaming UI)
- **JavaScript (ES6+)**
- **Three.js (r147)** (bundled locally in `vendor/three.min.js`)
- **Native HTML5 Drag and Drop API** + Pointer/Touch Drag Support
- **Web Audio API** & **Web Speech API (`speechSynthesis`)**
- **LocalStorage API**

## Project Structure
```text
Line Order (C++)/
├── index.html
├── vercel.json
├── .gitignore
├── README.md
├── css/
│   └── styles.css
├── js/
│   ├── app.js
│   ├── audio.js
│   ├── cppSimulator.js
│   ├── dragdrop.js
│   ├── errorSolver.js
│   ├── levels.js
│   ├── scene3d.js
│   └── storage.js
└── vendor/
    └── three.min.js
```

## All 15 C++ Levels

### Beginner (Levels 1–5)
1. **Hello World** — Your First C++ Program
2. **Understanding Header Files** — Header Files & Namespaces
3. **Main Function** — The `int main()` Entry Point
4. **Using `cout`** — Printing Multiple Lines with `cout`
5. **Return Statement** — Ending a Program with `return 0;`

### Intermediate (Levels 6–10)
6. **Declaring Variables** — Variables & Data Types (`int`)
7. **Addition of Two Numbers** — Arithmetic Addition (`+`)
8. **Subtraction Program** — Arithmetic Subtraction (`-`)
9. **Multiplication Program** — Arithmetic Multiplication (`*`)
10. **Division Program** — Integer Division (`/`)

### Advanced (Levels 11–15)
11. **If-Else Statement** — Conditional Decisions (`if` / `else`)
12. **Even and Odd Numbers** — Modulo Operator (`%`) & Conditionals
13. **For Loop** — Repeating Actions with `for` Loops
14. **Multiplication Table** — Loops + Multiplication
15. **Complete C++ Program Challenge** — Variables + Loop + Conditional Mastery

## How to Play
1. Read the programming question and Expected Output preview.
2. Inspect the randomly shuffled C++ code blocks on the right panel.
3. Drag each block into the numbered slots in **BUILD YOUR CODE**.
4. Arrange, swap, or remove blocks until the program flows top-to-bottom.
5. Click **RUN CODE** to preview output or **CHECK ANSWER** to submit.
6. Read the simple English **Learning Card** & line-by-line code breakdown.
7. Earn stars, collect badges, and replay any level anytime.

## Local Installation & Running
This is a zero-build static web application:
```bash
git clone https://github.com/prathamdisahu-cyber/Line-Order-C-.git
cd Line-Order-C-
# Option 1: Open index.html directly in your browser
# Option 2: Serve locally via Python
python -m http.server 8080
```
Then open `http://localhost:8080/` in your browser.

