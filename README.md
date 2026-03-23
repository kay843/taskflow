# TaskFlow – Task Manager Web App

A lightweight, browser-based task management app built with **vanilla JavaScript**, HTML, and CSS.

## Features

- Add tasks with priority levels (Low / Medium / High)
- Mark tasks as complete / incomplete
- Filter tasks by status: All, Active, Completed
- Delete individual tasks or clear all completed at once
- Tasks persist in **localStorage** (no backend needed)
- Fully responsive design

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 / DOM API | Page structure and dynamic element creation |
| CSS3 | Responsive layout and styling |
| Vanilla JavaScript | Event handling, DOM manipulation, state management |
| localStorage (Web Storage API) | Client-side data persistence |

## How to Run

1. Clone the repository:
   ```bash
   git clone https://github.com/kay843/taskflow.git
   cd taskflow
   ```
2. Open `index.html` in your browser — no build step required.

## Project Structure

```
taskflow/
├── index.html   # App structure and markup
├── style.css    # Styling and responsive layout
├── app.js       # All app logic (DOM, events, storage)
└── README.md
```

## Key Concepts Demonstrated

- **DOM Manipulation** – dynamically creating, updating, and removing elements
- **Event Handling** – click, change, and keydown listeners
- **Data Persistence** – reading/writing JSON to localStorage
- **Filtering & State Management** – maintaining UI state across renders
- **Input Sanitization** – escaping HTML to prevent XSS

## Screenshots

> Open `index.html` in your browser to see it in action.

## Author

Kainat Imran – [github.com/kay843](https://github.com/kay843)
