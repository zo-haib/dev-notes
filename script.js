
const noteForm = document.getElementById("noteForm");
const noteTitle = document.getElementById("noteTitle");
const noteContent = document.getElementById("noteContent");
const notesContainer = document.getElementById("notesContainer");
const searchInput = document.getElementById("searchInput");
const addButton = document.getElementById("addNote");
const cancelEditButton = document.getElementById("cancelEdit");
const formHeading = document.getElementById("formHeading");
const notesCount = document.getElementById("notesCount");

const STORAGE_KEY = "devnotes";

// Application state
let notes = loadNotes();
let editingNoteId = null;


// 1. Load notes from LocalStorage

function loadNotes() {
    try {
        const savedNotes = localStorage.getItem(STORAGE_KEY);

        if (!savedNotes) {
            return [];
        }

        const parsedNotes = JSON.parse(savedNotes);

        return Array.isArray(parsedNotes) ? parsedNotes : [];

    } catch (error) {
        console.error("Unable to load notes:", error);
        return [];
    }
}


// 2. Save notes to LocalStorage

function saveNotes() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    } catch (error) {
        alert("Unable to save notes. Browser storage may be full or unavailable.");
        console.error("Unable to save notes:", error);
    }
}


// 3. Format note date

function formatDate(date) {
    return new Date(date).toLocaleString();
}


// 4. Display notes

function renderNotes() {

    notesContainer.replaceChildren();

    const searchTerm = searchInput.value.trim().toLowerCase();

    const filteredNotes = notes.filter(function (note) {

        return (
            note.title.toLowerCase().includes(searchTerm) ||
            note.content.toLowerCase().includes(searchTerm)
        );

    });

    notesCount.textContent =
        `${notes.length} ${notes.length === 1 ? "note" : "notes"}`;

    if (filteredNotes.length === 0) {

        const emptyMessage = document.createElement("p");

        emptyMessage.classList.add("empty-message");

        emptyMessage.textContent = searchTerm
            ? "No matching notes found."
            : "No notes yet. Create your first note!";

        notesContainer.appendChild(emptyMessage);

        return;
    }

    filteredNotes.forEach(function (note) {

        // Create note card

        const noteCard = document.createElement("div");

        noteCard.classList.add("note-card");
        noteCard.dataset.id = note.id;

        // Create heading

        const heading = document.createElement("h3");

        heading.textContent = note.title;

        // Create content

        const paragraph = document.createElement("p");

        paragraph.textContent = note.content;

        // Create timestamp

        const date = document.createElement("span");

        date.classList.add("note-date");

        const displayedDate = note.updatedAt || note.createdAt;

        date.textContent = displayedDate
            ? `Last updated: ${formatDate(displayedDate)}`
            : "";

        // Create action buttons

        const actions = document.createElement("div");

        actions.classList.add("note-actions");

        const editButton = document.createElement("button");

        editButton.textContent = "Edit";
        editButton.classList.add("edit-btn");
        editButton.type = "button";
        editButton.dataset.action = "edit";

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.classList.add("delete-btn");
        deleteButton.type = "button";
        deleteButton.dataset.action = "delete";

        // Build card

        actions.appendChild(editButton);
        actions.appendChild(deleteButton);

        noteCard.appendChild(heading);
        noteCard.appendChild(paragraph);
        noteCard.appendChild(date);
        noteCard.appendChild(actions);

        notesContainer.appendChild(noteCard);

    });

}


// 5. Create a new note or update an existing note

noteForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const title = noteTitle.value.trim();
    const content = noteContent.value.trim();

    // Validate inputs

    if (title === "" || content === "") {

        alert("Please enter both title and content.");

        return;
    }

    const currentTime = new Date().toISOString();

    if (editingNoteId !== null) {

        // Update existing note

        const noteToUpdate = notes.find(function (note) {
            return note.id === editingNoteId;
        });

        if (!noteToUpdate) {
            alert("Note not found.");
            resetForm();
            return;
        }

        noteToUpdate.title = title;
        noteToUpdate.content = content;
        noteToUpdate.updatedAt = currentTime;

    } else {

        // Create new note

        const newNote = {
            id: crypto.randomUUID(),
            title: title,
            content: content,
            createdAt: currentTime,
            updatedAt: null
        };

        notes.unshift(newNote);

    }

    // Save and update UI

    saveNotes();

    resetForm();

    renderNotes();

});


// 6. Handle Edit and Delete buttons

notesContainer.addEventListener("click", function (event) {

    const clickedButton = event.target.closest("button");

    if (!clickedButton) {
        return;
    }

    const noteCard = clickedButton.closest(".note-card");

    if (!noteCard) {
        return;
    }

    const noteId = noteCard.dataset.id;

    const action = clickedButton.dataset.action;

    // Find selected note

    const selectedNote = notes.find(function (note) {
        return note.id === noteId;
    });

    if (!selectedNote) {
        return;
    }


    // Edit note

    if (action === "edit") {

        noteTitle.value = selectedNote.title;

        noteContent.value = selectedNote.content;

        editingNoteId = selectedNote.id;

        formHeading.textContent = "Edit Note";

        addButton.textContent = "Update Note";

        cancelEditButton.hidden = false;

        noteTitle.focus();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }


    // Delete note

    if (action === "delete") {

        const confirmed = confirm(
            "Are you sure you want to delete this note?"
        );

        if (!confirmed) {
            return;
        }

        notes = notes.filter(function (note) {
            return note.id !== noteId;
        });

        saveNotes();

        if (editingNoteId === noteId) {
            resetForm();
        }

        renderNotes();

    }

});


// 7. Search notes

searchInput.addEventListener("input", function () {

    renderNotes();

});


// 8. Reset form

function resetForm() {

    noteForm.reset();

    editingNoteId = null;

    formHeading.textContent = "Create a Note";

    addButton.textContent = "Add Note";

    cancelEditButton.hidden = true;

}


// 9. Cancel editing

cancelEditButton.addEventListener("click", function () {

    resetForm();

});


// 10. Initial application rendering

renderNotes();

console.log("DevNotes application initialized!");
