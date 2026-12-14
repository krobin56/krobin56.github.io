function checkDivision(number, divisor) {
    return number % divisor === 0;
}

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

    const rules = [
        {
            divisor: 3,
            word: "Taco"
        },
        {
            divisor: 5,
            word: "Salsa"
        },
        {
            divisor: 7,
            word: "Bang"
        }
    ];

    const output = document.getElementById("output");

    output.innerHTML = "";

    const list = document.createElement("ol");

    for (let i = 1; i <= 140; i++) {
        const listItem = document.createElement("li");

        const words = [];

        rules.forEach(function(rule) {
            if (checkDivision(i, rule.divisor)) {
                words.push(rule.word);
            }
        });

        if (words.length === 0) {
            listItem.textContent = "Crunch";
        } else {
            listItem.textContent = words.join(" ");
        }

        list.appendChild(listItem);
    }

    output.appendChild(list);
});
