
const entryDate = document.getElementById("entryDate");
const entryTitle = document.getElementById("entryTitle");
const entryContent = document.getElementById("entryContent");
const saveEntry = document.getElementById("saveEntry");
const entryHistory = document.getElementById("entryHistory");

// Set today's date automatically
entryDate.value = new Date().toISOString().split("T")[0];

// Load saved entries
let entries = JSON.parse(localStorage.getItem("diaryEntries")) || [];

// Display entries
function displayEntries() {
    entryHistory.innerHTML = "";

    entries.forEach((entry, index) => {
        const card = document.createElement("div");
        card.className = "mood-card";

        const title = document.createElement("h3");
        title.textContent = entry.title || "Untitled Entry ♡";

        const date = document.createElement("p");
        date.textContent = entry.date;

        const content = document.createElement("p");
        content.textContent = entry.content;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete Entry";
        deleteButton.addEventListener("click", () => {
            entries.splice(index, 1);
            localStorage.setItem("diaryEntries", JSON.stringify(entries));
            displayEntries();
        });

        card.append(title, date, content, deleteButton);
        entryHistory.appendChild(card);
    });
}

// Save a new entry
saveEntry.addEventListener("click", () => {
    const title = entryTitle.value.trim();
    const content = entryContent.value.trim();
    const date = entryDate.value;

    if (!content) {
        alert("Write something in your diary first! ♡");
        return;
    }

    const newEntry = {
        title: title,
        date: date,
        content: content
    };

    entries.unshift(newEntry);

    localStorage.setItem("diaryEntries", JSON.stringify(entries));

    entryTitle.value = "";
    entryContent.value = "";

    displayEntries();

    alert("Your diary entry has been saved! ♡");
});

// Show previous entries when the page opens
displayEntries();
