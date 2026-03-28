# GEMINI.md

## Project Overview
This is a modern, responsive To-Do List application built with pure web technologies. It features a clean user interface for managing daily tasks with local data persistence.

- **Main Technologies:** HTML5, CSS3, Vanilla JavaScript
- **Icons:** [Lucide Icons](https://lucide.dev/) (loaded via CDN)
- **Data Persistence:** Uses the browser's `localStorage` to save tasks across sessions.
- **Architecture:** Simple Client-Side Single Page Application (SPA).

## Directory Structure
- `todo-app/`
    - `index.html`: The main entry point containing the application structure and layout.
    - `style.css`: Contains all visual styling, including responsive design and interactive states.
    - `app.js`: Contains the application logic, state management, and DOM manipulation.

## Features
- **Task Management:** Add, toggle completion status, and delete tasks.
- **Filtering:** View tasks by status: "All" (전체), "Active" (진행 중), or "Completed" (완료).
- **Bulk Actions:** Clear all completed tasks at once.
- **Stats & Info:** Real-time counter for remaining tasks and a dynamic date display.

## Building and Running
As this is a pure frontend project, no build step or server is required.
1. **To Run:** Open `todo-app/index.html` directly in any modern web browser.
2. **Testing:** Manual testing by interacting with the UI.

## Development Conventions
- **Naming:** Follows standard web development conventions (camelCase for JS variables, kebab-case for CSS classes).
- **State Management:** The application state is managed in a central `todos` array in `app.js`, with the UI re-rendering on every state change.
- **External Dependencies:** Only uses Lucide Icons via CDN; minimize adding further heavy libraries to maintain simplicity.
