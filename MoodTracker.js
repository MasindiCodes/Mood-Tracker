const myMood = document.getElementById("myMood");
const display = document.getElementById("display");
const submit = document.getElementById("submit");
const colors = ["pink", "lightblue", "lightgreen", "orange", "violet"];

submit.addEventListener("click", (event) => {
    const moodText = myMood.value.trim();
    if (moodText === "") {
        return; // Do nothing if input is empty
    }

    // Create a new list item
    const newMoodItem = document.createElement("li");
    newMoodItem.textContent = moodText;

    // Assign a random background color
    const randomIndex = Math.floor(Math.random() * colors.length);
    newMoodItem.style.backgroundColor = colors[randomIndex];

    // Append to the display
    display.appendChild(newMoodItem);

    // Clear the input field
    myMood.value = "";
});
const clear = document.getElementById("clear");
clear.addEventListener("click", () => {
    display.innerHTML = "";
});

