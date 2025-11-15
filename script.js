const addBtn = document.getElementById("addBtn");
const notesContainer = document.getElementById("notesContainer");

// Load saved notes from LocalStorage
function loadNotes() {
  notesContainer.innerHTML = "";
  const notes = JSON.parse(localStorage.getItem("notes")) || [];

  notes.forEach((text, index) => {
    createNote(text, index);
  });
}

// Create a new note
function createNote(text = "", index) {
  const note = document.createElement("div");
  note.className = "note";

  note.innerHTML = `
    <textarea>${text}</textarea>
    <button class="deleteBtn">Delete</button>
  `;

  // Delete note
  note.querySelector(".deleteBtn").addEventListener("click", () => {
    deleteNote(index);
  });

  // Update note on typing
  note.querySelector("textarea").addEventListener("input", (e) => {
    updateNote(index, e.target.value);
  });

  notesContainer.appendChild(note);
}

// Add new blank note
addBtn.addEventListener("click", () => {
  const notes = JSON.parse(localStorage.getItem("notes")) || [];
  notes.push("");
  localStorage.setItem("notes", JSON.stringify(notes));
  loadNotes();
});

// Update note text
function updateNote(index, newText) {
  const notes = JSON.parse(localStorage.getItem("notes"));
  notes[index] = newText;
  localStorage.setItem("notes", JSON.stringify(notes));
}

// Delete note
function deleteNote(index) {
  const notes = JSON.parse(localStorage.getItem("notes"));
  notes.splice(index, 1);
  localStorage.setItem("notes", JSON.stringify(notes));
  loadNotes();
}

loadNotes();
