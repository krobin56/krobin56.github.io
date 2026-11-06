function checkDivision(number, divisor) {
    return number % divisor === 0;
}

document.getElementById("name-form").addEventListener("submit", function (event) {
    event.preventDefault();

    const firstName = document.getElementById("first_name").value.trim();
    const middleInitial = document.getElementById("middle_initial").value.trim();
    const lastName = document.getElementById("last_name").value.trim();
    const count = Number(document.getElementById("count").value);

    let fullName = firstName;

    if (middleInitial !== "") {
        fullName += " " + middleInitial.toUpperCase() + ".";
    }

    fullName += " " + lastName;

    document.getElementById("greeting").textContent =
        "Welcome to More Like a Taco, " + fullName + "!";

    const firstDivisor = 3;
    const secondDivisor = 5;

    let output = "<ol>";

    for (let number = 1; number <= count; number++) {
        let message = "Taco Time";

        if (
            checkDivision(number, firstDivisor) &&
            checkDivision(number, secondDivisor)
        ) {
            message = "CRUNCH! TACO!";
        } else if (checkDivision(number, firstDivisor)) {
            message = "CRUNCH!";
        } else if (checkDivision(number, secondDivisor)) {
            message = "TACO!";
        }

        output += "<li>" + message + "</li>";
    }

    output += "</ol>";

    document.getElementById("results").innerHTML = output;
});
