
const moodDate = document.getElementById("moodDate");
const moodNote = document.getElementById("moodNote");
const saveMood = document.getElementById("saveMood");
const moodHistory = document.getElementById("moodHistory");

// Set today's date
const today = new Date();
moodDate.value = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
].join("-");

// Mood emojis
const moodEmojis = {
    Happy: "☀️",
    Calm: "🌷",
    Sad: "☁️",
    Anxious: "🦋",
    Angry: "🌹",
    Tired: "🌙"
};

// Load saved moods
let moods = JSON.parse(localStorage.getItem("moods")) || [];

// Display previous entries
function displayMoods() {
    moodHistory.innerHTML = "";

    moods.forEach((entry) => {
        const card = document.createElement("div");
        card.className = "mood-card";

        const title = document.createElement("h3");
        title.textContent = `${moodEmojis[entry.mood]} ${entry.mood} ♡`;

        const date = document.createElement("p");
        date.textContent = entry.date;

        const note = document.createElement("p");
        note.textContent = entry.note;

        card.append(title, date, note);
        moodHistory.appendChild(card);
    });
}

// Save a mood
saveMood.addEventListener("click", () => {

    const selectedMood = document.querySelector(
        'input[name="mood"]:checked'
    );

    if (!selectedMood) {
        alert("Please select a mood first! ♡");
        return;
    }

    const entry = {
        mood: selectedMood.value,
        date: moodDate.value,
        note: moodNote.value
    };

    moods.unshift(entry);

    localStorage.setItem("moods", JSON.stringify(moods));

    moodNote.value = "";
    selectedMood.checked = false;

    displayMoods();

    alert("Your mood has been saved! ♡");
});

// Show saved entries when page opens
displayMoods();
