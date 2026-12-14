"use strict";

// This script handles the Fizz Buzz 4 form and generates the numbered output.

const form = document.getElementById("fizzbuzz-form");
const greeting = document.getElementById("greeting");
const output = document.getElementById("output");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const firstName = document.getElementById("first-name").value.trim();
    const middleName = document.getElementById("middle-name").value.trim();
    const lastName = document.getElementById("last-name").value.trim();

    const startNumber = Number(document.getElementById("start-number").value);
    const count = Number(document.getElementById("count").value);

    const numberOne = Number(document.getElementById("number-one").value);
    const numberTwo = Number(document.getElementById("number-two").value);
    const numberThree = Number(document.getElementById("number-three").value);

    const wordOne = document.getElementById("word-one").value.trim();
    const wordTwo = document.getElementById("word-two").value.trim();
    const wordThree = document.getElementById("word-three").value.trim();

    const defaultWord = document.getElementById("default-word").value.trim();

    let fullName = firstName;

    if (middleName !== "") {
        fullName += " " + middleName;
    }

    fullName += " " + lastName;

    greeting.textContent = "Welcome, " + fullName + "!";

    let results = "";

    for (let i = startNumber; i <= count; i += 1) {
        let words = "";

        if (i % numberOne === 0) {
            words += wordOne;
        }

        if (i % numberTwo === 0) {
            if (words !== "") {
                words += " ";
            }

            words += wordTwo;
        }

        if (i % numberThree === 0) {
            if (words !== "") {
                words += " ";
            }

            words += wordThree;
        }

        if (words === "") {
            words = defaultWord;
        }

        if (words === "") {
            results += "<li>" + i + "</li>";
        } else {
            results += "<li>" + i + " — " + words + "</li>";
        }
    }

    output.innerHTML =
        "<p>Here are your Fizz Buzz results from " +
        startNumber +
        " through " +
        count +
        ".</p>" +
        "<ol>" +
        results +
        "</ol>";
});
