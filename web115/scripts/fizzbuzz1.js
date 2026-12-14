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

    const output = document.getElementById("output");

    output.innerHTML = "";

    const list = document.createElement("ol");

    for (let i = 1; i <= 140; i++) {
        const listItem = document.createElement("li");

        if (i % 3 === 0 && i % 5 === 0) {
            listItem.textContent = "Taco Salsa";
        } else if (i % 3 === 0) {
            listItem.textContent = "Taco";
        } else if (i % 5 === 0) {
            listItem.textContent = "Salsa";
        } else {
            listItem.textContent = "Crunch";
        }

        list.appendChild(listItem);
    }

    output.appendChild(list);
});
