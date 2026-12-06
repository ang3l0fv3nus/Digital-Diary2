
const mealDate = document.getElementById("mealDate");
const breakfast = document.getElementById("breakfast");
const lunch = document.getElementById("lunch");
const dinner = document.getElementById("dinner");
const snacks = document.getElementById("snacks");
const mealNotes = document.getElementById("mealNotes");
const saveMeal = document.getElementById("saveMeal");
const mealHistory = document.getElementById("mealHistory");

// Set today's date
const today = new Date();

mealDate.value = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
].join("-");

// Load saved meals
let meals = JSON.parse(localStorage.getItem("meals")) || [];

// Display previous entries
function displayMeals() {
    mealHistory.innerHTML = "";

    meals.forEach((entry) => {
        const card = document.createElement("div");
        card.className = "mood-card";

        const title = document.createElement("h3");
        title.textContent = `♡ ${entry.date}`;

        const breakfastText = document.createElement("p");
        breakfastText.textContent = `🍳 Breakfast: ${entry.breakfast || "Not recorded"}`;

        const lunchText = document.createElement("p");
        lunchText.textContent = `🥪 Lunch: ${entry.lunch || "Not recorded"}`;

        const dinnerText = document.createElement("p");
        dinnerText.textContent = `🍰 Dinner: ${entry.dinner || "Not recorded"}`;

        const snacksText = document.createElement("p");
        snacksText.textContent = `🍓 Snacks: ${entry.snacks || "Not recorded"}`;

        const notesText = document.createElement("p");
        notesText.textContent = `♡ Notes: ${entry.notes || "None"}`;

        card.append(
            title,
            breakfastText,
            lunchText,
            dinnerText,
            snacksText,
            notesText
        );

        mealHistory.appendChild(card);
    });
}

// Save a meal entry
saveMeal.addEventListener("click", () => {

    const entry = {
        date: mealDate.value,
        breakfast: breakfast.value.trim(),
        lunch: lunch.value.trim(),
        dinner: dinner.value.trim(),
        snacks: snacks.value.trim(),
        notes: mealNotes.value.trim()
    };

    if (
        !entry.breakfast &&
        !entry.lunch &&
        !entry.dinner &&
        !entry.snacks &&
        !entry.notes
    ) {
        alert("Write something in your food journal first! ♡");
        return;
    }

    meals.unshift(entry);

    localStorage.setItem("meals", JSON.stringify(meals));

    breakfast.value = "";
    lunch.value = "";
    dinner.value = "";
    snacks.value = "";
    mealNotes.value = "";

    displayMeals();

    alert("Your meal journal entry has been saved! ♡");
});

// Show saved entries
displayMeals();
