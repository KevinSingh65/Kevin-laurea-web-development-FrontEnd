// WS05 student starter / opiskelijan aloituspohja
const animalForm = document.getElementById("animalForm");
const animalName = document.getElementById("animalName");
const animalSpecies = document.getElementById("animalSpecies");
const careNote = document.getElementById("careNote");
const nameError = document.getElementById("nameError");
const speciesError = document.getElementById("speciesError");
const noteError = document.getElementById("noteError");
const formResult = document.getElementById("formResult");

// Exercises 1 and 3 / Harjoitukset 1 ja 3
animalForm.addEventListener("submit", function (event) {
    event.preventDefault();
    nameError.textContent = "";
    speciesError.textContent = "";
    noteError.textContent = "";
    formResult.textContent = "";

    const nameValue = animalName.value.trim();
    const speciesValue = animalSpecies.value.trim();
    const noteValue = careNote.value.trim();

    let isValid = true;

    if (nameValue === "") {
        nameError.textContent = "Name is required.";
        isValid = false;
    }
    if (speciesValue === "") {
        speciesError.textContent = "Species is required.";
        isValid = false;
    }
    if (noteValue.length < 1 || noteValue.length > 150) {
        noteError.textContent = "Care note must be between 1 and 150 characters.";
        isValid = false;
    }

    if (isValid) {
        const animal = { name: nameValue, species: speciesValue, note: noteValue };
    
        localStorage.setItem("ws05Animal", JSON.stringify(animal));

        formResult.textContent = "Animal saved successfully.";
        console.log(animal); 
    }
});

// Exercise 2 / Harjoitus 2
const sponsorForm = document.getElementById("sponsorForm");
const animalType = document.getElementById("animalType");
const yearsInput = document.getElementById("years");
const cost = document.getElementById("cost");
const discountMessage = document.getElementById("discountMessage");

sponsorForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const annualFee = Number(animalType.value);
    const years = Number(yearsInput.value);

    if (!Number.isInteger(years) || years < 1) {
        cost.textContent = "Please enter a whole number of years.";
        discountMessage.textContent = "";
        return;
    }

    let total = annualFee * years;
    let discount = 0;
    if (years > 2) {
        const percentageDiscount = total * 0.2;
        total = total - percentageDiscount;
        discount = discount + percentageDiscount;
    }

    if (years >= 5) {
        total = total - 5;
        discount = discount + 5;
    }

    cost.textContent = "Total: €" + total.toFixed(2);
    discountMessage.textContent = "Discount: €" + discount.toFixed(2);
});

// Exercise 4 / Harjoitus 4
const loadButton = document.getElementById("loadAnimal");
const clearButton = document.getElementById("clearAnimal");
const savedAnimal = document.getElementById("savedAnimal");

function loadAnimal() {
    const data = localStorage.getItem("ws05Animal");

    if (data === null) {
        savedAnimal.textContent = "No animal saved.";
        return;
    }
    const animal = JSON.parse(data);

    savedAnimal.textContent = `Name: ${animal.name}, Species: ${animal.species}, Note: ${animal.note}`;
}

loadButton.addEventListener("click", loadAnimal);
clearButton.addEventListener("click", function () {
    localStorage.removeItem("ws05Animal");
    loadAnimal();
});

loadAnimal();

