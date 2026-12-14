document.getElementById("fizzbuzz-form").addEventListener("submit", function(event) {
    event.preventDefault();

    const firstName = document.getElementById("first-name").value.trim();
    const middleInitial = document.getElementById("middle-initial").value.trim();
    const lastName = document.getElementById("last-name").value.trim();

    let fullName = firstName;

    if (middleInitial !== "") {
        fullName += " " + middleInitial.toUpperCase() + ".";
    }

    fullName += " " + lastName;

    document.getElementById("greeting").textContent =
        "Welcome to More Like a Taco, " + fullName + "!";

    let countTo = prompt(
        "How high do you want to count, " + firstName + "?",
        "125"
    );

    countTo = parseInt(countTo, 10);

    if (isNaN(countTo) || countTo < 1) {
        countTo = 125;
    }

    const output = document.getElementById("output");

    output.innerHTML = "";

    const list = document.createElement("ol");

    for (let i = 1; i <= countTo; i++) {
        const listItem = document.createElement("li");

        if (i % 2 === 0) {
            listItem.textContent = "Taco Time - the number is even";
        } else {
            listItem.textContent = "Taco Time - the number is odd";
        }

        list.appendChild(listItem);
    }

    output.appendChild(list);
});
