// MUOKATAAN OTSIKKOA KUN NAPPIA PAINETAAN

const changeHeadingButton = document.querySelector("#changeHeadingButton");
const taskOneHeading = document.querySelector("#taskOneHeading");

changeHeadingButton.addEventListener("click", function () {
    taskOneHeading.textContent = "Muokattu otsikko!";
});

// -------------------------------------------------- EXAMPLE 1 ANIMAL TABLE

const animalButton = document.querySelector("#animalButton");
const animalTable = document.querySelector("#animalTable");

animalButton.addEventListener("click", function () {
    animalTable.hidden = !animalTable.hidden;
    console.log("nappia painettu!");

});

// -------------------------------------------------- EXAMPLE 3 LISTEN DROPDOWN SELECT

const animalSelect = document.querySelector("#animalSelect");
const animalName = document.querySelector("#animalName");
const animalImage = document.querySelector("#animalImage");
const animalDescription = document.querySelector("#animalDescription");

// listener for the select element from the drop down list.

animalSelect.addEventListener("change", function () {
    const selectedAnimal = animalSelect.value;

      // ex3

      console.log("selected animal:", selectedAnimal);

      if (selectedAnimal === "tiger") {
        animalName.textContent = "Tiger";
        animalImage.src = "images/tiger.png";
        animalImage.alt = "Tiger";
        animalDescription.textContent = "Tigers are large wild cats native to Asia. They are known for their distinctive orange coat with black stripes.";

      } else if (selectedAnimal === "elephant") {
        animalName.textContent = "Elephant";
        animalImage.src = "images/elephant.png";
        animalImage.alt = "Elephant";
        animalDescription.textContent = "Elephants are large mammals.";

      } else if (selectedAnimal === "panda") {
        animalName.textContent = "Panda";
        animalImage.src = "images/panda.png";
        animalImage.alt = "Panda";
        animalDescription.textContent = "Pandas are black and white bears native to China.";

      } else if (selectedAnimal === "penguin") {
        animalName.textContent = "Penguin";
        animalImage.src = "images/penguin.png";
        animalImage.alt = "Penguin";
        animalDescription.textContent = "Penguins are flightless birds that live in the Southern Hemisphere.";

      }
})

animalImage.addEventListener("mouseenter", function () {
    animalImage.classList.add("image-highlight");
});

animalImage.addEventListener("mouseleave", function () {
    animalImage.classList.remove("image-highlight");
});
// listener for the select element from the drop down list.
// function to update the DOM based on the selected animal

// -------------------------------------------------- EXAMPLE 4 CSS

const heading = document.querySelector("#taskOneHeading");
const changeStyleButton = document.querySelector("#changeStyleButton");

changeStyleButton.addEventListener("click", function () {
    heading.classList.toggle("highlight");
});

// ex1

const changeTextButton = document.querySelector("#changeTextButton");
const animalText = document.querySelector("#animalText");

changeTextButton.addEventListener("click", function () {
    animalText.textContent = "Muokattu teksti!";
});

// ex2

const animalContent = document.querySelector("#animalContent");

const animalHeading = document.createElement("h3");
animalHeading.textContent = "Animal of the day";
animalHeading.classList.add("animal-heading");

const animalParagraph = document.createElement("p");
animalParagraph.textContent = "Tigers are large wild cats native to Asia. They are known for their distinctive orange coat with black stripes.";

const animalPicture = document.createElement("img");
animalPicture.src = "images/tiger.png";
animalPicture.alt = "Tiger";

animalContent.append(animalHeading, animalParagraph, animalPicture);

const hideAnimalButton = document.querySelector("#hideAnimalButton");
const showAnimalButton = document.querySelector("#showAnimalButton");

hideAnimalButton.addEventListener("click", function () {
    animalContent.hidden = true;
});

showAnimalButton.addEventListener("click", function () {
    animalContent.hidden = false;
});

//ex4

const animalForm = document.querySelector("#animalForm");

animalForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const observationAnimal = document.querySelector("#observationAnimal").value;
    const observationLocation = document.querySelector("#observationLocation").value;
    const observationDate = document.querySelector("#observationDate").value;

    if (observationAnimal.trim() === "" || observationLocation.trim() === "" || observationDate.trim() === "") {
        alert("Please fill in all fields.");
        return;
    } 

    const newRow = document.createElement("tr");

    const animalCell = document.createElement("td");
    animalCell.textContent = observationAnimal;

    const locationCell = document.createElement("td");
    locationCell.textContent = observationLocation;

    const dateCell = document.createElement("td");
    dateCell.textContent = observationDate;

    newRow.append(animalCell, locationCell, dateCell);

    document.querySelector("#observationTableBody").append(newRow);
});