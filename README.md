# Kanban Task Board

A responsive, state-driven Kanban Task Board web application built using HTML5, CSS3, and modern Vanilla JavaScript (ES6+). This application manages workflows across multi-stage columns with inline task editing, priority tagging, persistent local storage, search filtering, and native drag-and-drop mechanics.

---

## Features

- **3-Column Workflow Architecture:** Categorize tasks across `To Do`, `In Progress`, and `Done`.
- **State Persistence:** Task state automatically saves to browser `localStorage` and persists across page reloads.
- **Priority System:** Color-coded priority indicators (High = Red, Medium = Yellow, Low = Green).
- **Inline Editing:** Double-click task card titles to edit inline without modal popups.
- **Drag-and-Drop:** Native HTML5 Drag and Drop API support for moving tasks between columns alongside button controls.
- **Real-Time Data Filtering:** Global search input filters rendered task cards dynamically.
- **Responsive UI:** CSS Flexbox and CSS Grid layout styled for desktop and mobile viewports.

---

## File Structure

```text
kanban-board/
├── index.html       # Application DOM structure and semantic layout
├── styles.css       # Complete layout styling and priority color indicators
├── script.js        # Core client-side state logic and DOM manipulations
├── README.md        # Project documentation and deployment setup
└── Prompts.md       # AI prompt log detailing engineering iteration history