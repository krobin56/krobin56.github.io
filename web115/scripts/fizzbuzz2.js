function checkDivision(number, divisor) {
    return number % divisor === 0;
}

document.getElementById("name-form").addEventListener("submit", function (event) {
    event.preventDefault();

    const firstName = document.getElementById("first-name").value.trim();
    const middleName = document.getElementById("middle-name").value.trim();
    const lastName = document.getElementById("last-name").value.trim();

    const startNumber = Number(document.getElementById("start-number").value);
    const endNumber = Number(document.getElementById("end-number").value);

    let fullName = firstName;

    if (middleName !== "") {
        fullName += " " + middleName;
    }

    fullName += " " + lastName;

    document.getElementById("greeting").textContent =
        "Welcome to More Like a Taco, " + fullName + "!";

    const firstDivisor = 3;
    const secondDivisor = 5;

    let output = "<ol>";

    for (let number = startNumber; number <= endNumber; number++) {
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

        output += "<li>" + number + ": " + message + "</li>";
    }

    output += "</ol>";

    document.getElementById("results").innerHTML = output;
});
