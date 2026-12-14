"use strict";

// This script handles the Fizz Buzz 4 form and generates the numbered output.

const form = document.getElementById("fizzbuzz-form");
const output = document.getElementById("output");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const firstName = document.getElementById("first-name").value.trim();
    const middleInitial = document.getElementById("middle-initial").value.trim();
    const lastName = document.getElementById("last-name").value.trim();

    const numberOne = Number(document.getElementById("number-one").value);
    const numberTwo = Number(document.getElementById("number-two").value);
    const numberThree = Number(document.getElementById("number-three").value);

    const wordOne = document.getElementById("word-one").value.trim();
    const wordTwo = document.getElementById("word-two").value.trim();
    const wordThree = document.getElementById("word-three").value.trim();

    const defaultWord = document.getElementById("default-word").value.trim();
    const count = Number(document.getElementById("count").value);

    let fullName = firstName;

    if (middleInitial !== "") {
        fullName += " " + middleInitial + ".";
    }

    fullName += " " + lastName;

    let results = "";

    for (let i = 1; i <= count; i += 1) {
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
        "<h3>Welcome, " +
        fullName +
        "!</h3>" +
        "<p>Here are your Fizz Buzz results from 1 through " +
        count +
        ".</p>" +
        "<ol>" +
        results +
        "</ol>";
});
