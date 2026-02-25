# StudyFlow | Minimalist Task Manager

A lightweight, distraction-free web application designed for students to manage their daily study goals. Built with **Vanilla HTML5, CSS3, and JavaScript**, this app focuses on speed, simplicity, and visual progress tracking.

## 🚀 Features

-   **Daily Task Management:** Create, toggle, and delete tasks in a clean, single-page interface.
-   **Visual Progress Tracking:** Real-time progress bar and percentage counter that updates instantly as tasks are completed.
-   **Persistent Storage:** Uses `localStorage` to ensure your tasks and progress survive page refreshes and browser restarts.
-   **Responsive Design:** Fully optimized for mobile, tablet, and desktop viewing.
-   **Zero Dependencies:** No frameworks or external libraries required—fast loading and easy to maintain.

## 📂 File Structure

- `index.html` - The semantic structure and UI skeleton.
- `style.css` - Custom styling focusing on modern typography and smooth transitions.
- `script.js` - Core logic for task handling, progress calculation, and data persistence.

## 🛠️ How to Deploy

This project is a static web application, meaning it can be hosted almost anywhere for free.

1.  **Local Preview:** Open `index.html` in any modern web browser.
2.  **Standard Web Host:** Upload the `index.html`, `style.css`, and `script.js` files to your public directory (e.g., `public_html` or `www`).
3.  **GitHub Pages:** - Push this code to a GitHub repository.
    - Go to **Settings > Pages**.
    - Select the `main` branch and click **Save**. Your app will be live at `https://yourusername.github.io/repository-name`.

## 📝 Code Documentation

-   **Data Storage:** Tasks are stored as an array of objects: `{ text: string, completed: boolean }`.
-   **State Management:** The `render()` function serves as the single source of truth, updating the UI whenever the task array changes.
-   **Progress Logic:** Completion percentage is calculated dynamically using the ratio of completed tasks to total tasks.

---
*Created for the Student Task Management Project - February 2026*