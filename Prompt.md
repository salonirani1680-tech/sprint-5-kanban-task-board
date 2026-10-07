# Prompts Log — Kanban Task Board Engineering

This file documents the AI prompt iterations and architectural prompts used to build the Kanban Task Board application.

---

## Initial System & Architecture Prompt

```text
Task: Architect a client-side Kanban Task Board web application using modern Vanilla JavaScript (ES6+), HTML5, and CSS3.

Requirements Checklist:
1. UI Layout:
   - 3 columns: "To Do", "In Progress", "Done".
   - Clean, modern layout matching Trello/Jira design paradigms.

2. Functional Logic & State Management:
   - Centralized array store representing the state of all task objects.
   - Add task functionality with title and priority input (Low, Medium, High).
   - Delete task functionality on each individual task card.
   - Move task buttons (Left/Right arrows) to shift card status between columns.

3. UI/UX Polish:
   - Inline editing: Double-clicking a card title enables an edit state.
   - Priority border tags:
     - High -> Red left-border (`#de350b`)
     - Medium -> Yellow left-border (`#ffab00`)
     - Low -> Green left-border (`#36b37e`)
   - Browser LocalStorage synchronization for full state persistence across page refreshes.

4. Advanced Features:
   - Native HTML5 Drag-and-Drop API implementation across columns.
   - Real-time search filter bar matching task titles against query string.