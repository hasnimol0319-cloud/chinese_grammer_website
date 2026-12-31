# 汉语阶梯语法与练习 — A Chinese Grammar for Foreign Learners 1

A lightweight, offline-ready static web reader for browsing **A Chinese Grammar for Foreign Learners 1** (*汉语阶梯语法与练习*), organized across 235 pages with chapter and lesson navigation.

## Features

- **Chapter & Lesson Navigation**: Collapsible sidebar organized into 11 chapters (108 lessons total), plus quick links to **Cover and contents** (page 1) and **Answers** (starting at page 219).
- **Page Controls**: Navigate using Previous/Next buttons, jump directly to any page (`1`–`235`), or use the keyboard arrow keys (`ArrowLeft` / `ArrowRight`).
- **Zoom Support**: Adjust page size from `50%` to `200%` with the toolbar slider.
- **Active Position Indicator**: Highlights the current lesson, expands its chapter automatically, and displays the active chapter/lesson heading above the page.
- **Responsive Layout**: Adapts from a two-column desktop view to a stacked mobile layout on screens `760px` wide or smaller.
- **Self-Contained Assets**: Uses bundled Font Awesome icons (`fa/`) and local page images (`pages/`), requiring no external CDN or backend.

## Project Structure

```text
.
├── index.html   # Main page layout and toolbar controls
├── style.css    # Styling and responsive grid layout
├── script.js    # Lesson index (108 lessons), navigation, zoom, and keyboard controls
├── fa/          # Bundled Font Awesome CSS and webfonts
└── pages/       # Book page images (1.jpg – 235.jpg)
```

## Book Layout

| Section | Pages |
| :--- | :--- |
| Cover and contents | 1–13 |
| Chapter 1–11 (Lessons 1–108) | 14–218 |
| Answers | 219–235 |

## Usage

Open `index.html` directly in any web browser, or serve the folder with a local static server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Controls

| Action | Control |
| :--- | :--- |
| Previous page | `<` button or `←` key |
| Next page | `>` button or `→` key |
| Jump to page | Enter a number (`1`–`235`) in the page input |
| Zoom in / out | Drag the zoom slider (`50%`–`200%`) |
| Open a lesson | Expand a chapter in the sidebar and click a lesson |
