# DevNotes 📝

A simple, responsive note-taking web application built with HTML, CSS, and Vanilla JavaScript. Create, view, search, edit, and delete notes, with notes saved automatically in your browser.

## Features

- **Create notes:** Add notes with a title and description.
- **Read notes:** View saved notes.
- **Update notes:** Edit existing notes.
- **Delete notes:** Remove notes with confirmation.
- **Search notes:** Search by title or content.
- **Local storage:** Keep notes saved in the same browser after refreshing.
- **Input validation:** Prevent empty titles and descriptions.
- **Responsive design:** Use the application on desktop and mobile screens.
- **Timestamps:** Track when notes were created or updated.

## Technologies

- HTML5
- CSS3
- JavaScript (ES6+)
- Browser LocalStorage API

## Project structure

```text
DevNotes/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Getting started

### 1. Clone the repository

```bash
git clone https://github.com/zo-haib/dev-notes.git
```

### 2. Open the project folder

```bash
cd dev-notes
```

### 3. Run the application

Open `index.html` in your browser, or use the Live Server extension in Visual Studio Code.

No package installation or backend server is required.

## How to use

1. Enter a title and description.
2. Select **Add Note** to save the note.
3. View your saved notes in the notes section.
4. Search for notes using the search field.
5. Select **Edit** to update a note.
6. Select **Delete** to remove a note.

Notes are stored in the browser's LocalStorage. They remain available after refreshing the page in the same browser, but are not synced between devices or browsers.

## Concepts practiced

- DOM manipulation
- Event handling and event delegation
- JavaScript functions and objects
- Array methods such as `filter()`, `find()`, and `forEach()`
- JSON serialization and parsing
- Browser LocalStorage
- CRUD operations
- Form validation
- Responsive web design
- Git and GitHub workflow

## Future improvements

- Backend API integration
- Database storage
- User authentication
- Categories and tags
- Dark mode
- Note pinning and sorting

## Author

**Muhammad Zohaib**

- GitHub: [@zo-haib](https://github.com/zo-haib)

---

Built as a hands-on project to practice JavaScript, DOM manipulation, CRUD operations, and Git workflows.
