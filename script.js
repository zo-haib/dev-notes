const addButton = document.getElementById("addNote");

addButton.addEventListener("click", function () {
    const title = document.getElementById("noteTitle").value;
const content = document.getElementById("noteContent").value;

if (title.trim() === "" || content.trim() === "") {
    const note = document.createElement("div");

const noteHeading = document.createElement("h3");
noteHeading.textContent = title;

const noteParagraph = document.createElement("p");
noteParagraph.textContent = content;

note.appendChild(noteHeading);
note.appendChild(noteParagraph);

document.getElementById("notesContainer").appendChild(note);
    alert("Please enter title and content");
    return;
}
});