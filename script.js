const ingredientsList = [
    "Dragon Scale",
    "Phoenix Feather",
    "Unicorn Horn"
];

const spells = [
    "Fire Blast",
    "Ice Shield",
    "Thunder Strike",
    "Healing Light"
];

const generateButton = document.getElementById("generateButton");
const spellResult = document.getElementById("spellResult");
const spellArea = document.getElementById("spellArea");
const resetButton = document.getElementById("resetButton");
const colors = ["red", "blue", "green", "purple", "orange", "pink", "gold", "cyan", "magenta", "lime"];

generateButton.addEventListener("click", function () {

    let count = 3;

    spellResult.textContent = count;

    const countdown = setInterval(function () {

        count--;

        if (count > 0) {
            spellResult.textContent = count;
        } else {
            clearInterval(countdown);
        
    //Random Ingredient
    const randomIndex = Math.floor(Math.random() * ingredientsList.length);
    const randomIngredient = ingredientsList[randomIndex];

    //Random Spell
    const randomSpell = spells[Math.floor(Math.random() * spells.length)];

    spellResult.textContent = randomSpell + " created using " + randomIngredient + "!";

    //Random color
    const randomColorIndex = Math.floor(Math.random() * colors.length);
    const randomColor = colors[randomColorIndex];

    spellArea.style.backgroundColor = randomColor;
        }
    }, 1000);

});

resetButton.addEventListener("click", function () {
    spellResult.textContent = "";
    spellArea.style.backgroundColor = "";
});