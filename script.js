const addButton = document.getElementById("addNote");

addButton.addEventListener("click", function () {
    const title = document.getElementById("noteTitle").value;
const content = document.getElementById("noteContent").value;

if (title.trim() === "" || content.trim() === "") {
    alert("Please enter title and content");
    return;
}
});