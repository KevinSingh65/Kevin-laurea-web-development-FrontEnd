// ex1

function showTable() {
    const animal = "Tiikeri";
    const habitat = "Metsä";
    const diet = "Liha";

    const table = `
        <table>
            <tr>
                <th>Eläin</th>
                <th>Elinympäristö</th>
                <th>Ruokavalio</th>
            </tr>
            <tr>
                <td>${animal}</td>
                <td>${habitat}</td>
                <td>${diet}</td>
            </tr>
        </table>
    `;

    document.querySelector("#tableContainer").innerHTML = table;
}

// ex2

const exercise2Heading = document.querySelectorAll("h2")[1];

exercise2Heading.addEventListener("mouseover", function() {
    console.log("Stepped over me with a mouse!");
});

const exercise1Heading = document.querySelectorAll("h2")[0];

exercise1Heading.addEventListener("click", function() {
    exercise1Heading.style.color = "red";
    exercise1Heading.innerHTML = "Bye bye mouse!";
});

// ex3

const feedback = document.querySelector("#feedback");
const charcount = document.querySelector("#charcount");
const status = document.querySelector("#status");
const preview = document.querySelector("#preview");

feedback.addEventListener("focus", function() {
    status.innerHTML = "Kirjoitat palautetta";
    feedback.style.backgroundColor = "yellow";
});

feedback.addEventListener("blur", function() {
    status.innerHTML = "";
    feedback.style.backgroundColor = "";
});

feedback.addEventListener("input", function() {
    charcount.innerHTML = feedback.value.length + "/200";
    preview.innerHTML = feedback.value;
});

// ex4

const feedbackForm = document.querySelector("#feedbackForm");

feedbackForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (feedback.value.length < 10 || feedback.value.length > 200) {
        status.innerHTML = "Palaute on oltava 10–200 merkkiä pitkä";
    } else {
        status.innerHTML = "kiitos palautteesta!";
        feedback.value = "";
        charcount.innerHTML = "0/200";
        preview.innerHTML = "";
    }
});

// ex5

document.addEventListener("keydown", function(event) {
    console.log(event);

    document.querySelector("#keyinfo").innerHTML = "Key: " + event.key + " | Code: " + event.code;

    document.querySelector("#keybox").innerHTML = "Key: " + event.key;
    document.querySelector("#keybox").style.fontSize = "50px";
});