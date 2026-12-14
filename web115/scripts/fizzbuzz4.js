<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>K Rob's Kickin' Rito | WEB115 | Fizz Buzz 4</title>

    <link rel="stylesheet" href="styles/default.css">
    <link rel="icon" type="image/png" href="images/t6.png">

    <style>
        /* Fizz Buzz 4 form layout. */
        form {
            max-width: 750px;
            margin: 20px auto;
        }

        fieldset {
            margin-bottom: 20px;
            padding: 20px;
            border: 2px solid #7a2e1d;
        }

        legend {
            font-family: Georgia, serif;
            font-weight: bold;
        }

        label {
            display: block;
            margin-top: 12px;
            font-weight: bold;
        }

        input {
            width: 100%;
            max-width: 400px;
            padding: 8px;
            margin-top: 4px;
            box-sizing: border-box;
        }

        /* These classes keep the three name fields on one line. */
        .name-row {
            display: flex;
            gap: 12px;
            align-items: flex-end;
        }

        .name-field {
            flex: 1;
        }

        .name-field input {
            width: 100%;
        }

        button {
            margin-top: 15px;
            padding: 10px 18px;
            cursor: pointer;
        }

        /* The output id gives JavaScript a specific place to display results. */
        #output {
            max-width: 700px;
            margin: 25px auto;
        }

        #output ol {
            line-height: 1.6;
        }

        @media (max-width: 700px) {
            .name-row {
                flex-direction: column;
                align-items: stretch;
            }
        }
    </style>

    <script src="https://lint.page/kit/4d0fe3.js" crossorigin="anonymous"></script>
</head>

<body>

<header>
    <h1>K Rob's Kickin' Rito | WEB115</h1>

    <a href="index.html">
        <img src="images/t5.png" alt="More Like a Taco logo">
    </a>

    <p><em>Built fresh, one page at a time.</em></p>

    <nav>
        <a href="index.html">Home</a> |
        <a href="introduction.html">Introduction</a> |
        <a href="contract.html">Contract</a> |
        <a href="about.html">About</a> |
        <a href="brand.html">Brand</a>
    </nav>
</header>

<main>

    <h2>Fizz Buzz 4</h2>

    <p>
        Enter your name, choose three divisor numbers and three single-word
        outputs, then choose how high you want the list to count.
    </p>

    <form id="fizzbuzz-form">

        <fieldset>
            <legend>Your Name</legend>

            <!-- These classes keep the required name fields together on one line. -->
            <section class="name-row">

                <label class="name-field" for="first-name">
                    First Name
                    <input
                        type="text"
                        id="first-name"
                        name="first-name"
                        value="K"
                        required>
                </label>

                <label class="name-field" for="middle-name">
                    Middle Name
                    <input
                        type="text"
                        id="middle-name"
                        name="middle-name">
                </label>

                <label class="name-field" for="last-name">
                    Last Name
                    <input
                        type="text"
                        id="last-name"
                        name="last-name"
                        value="Rob"
                        required>
                </label>

            </section>
        </fieldset>

        <fieldset>
            <legend>Fizz Buzz Settings</legend>

            <label for="start-number">Start Number</label>
            <input
                type="number"
                id="start-number"
                name="start-number"
                value="1"
                min="1"
                required>

            <label for="count">Count To / Total</label>
            <input
                type="number"
                id="count"
                name="count"
                value="125"
                min="1"
                required>

            <label for="number-one">First Divisor</label>
            <input
                type="number"
                id="number-one"
                name="number-one"
                value="3"
                min="1"
                required>

            <label for="word-one">First Word</label>
            <input
                type="text"
                id="word-one"
                name="word-one"
                value="Taco"
                pattern="[A-Za-z]+"
                title="Enter one word only."
                required>

            <label for="number-two">Second Divisor</label>
            <input
                type="number"
                id="number-two"
                name="number-two"
                value="5"
                min="1"
                required>

            <label for="word-two">Second Word</label>
            <input
                type="text"
                id="word-two"
                name="word-two"
                value="Salsa"
                pattern="[A-Za-z]+"
                title="Enter one word only."
                required>

            <label for="number-three">Third Divisor</label>
            <input
                type="number"
                id="number-three"
                name="number-three"
                value="7"
                min="1"
                required>

            <label for="word-three">Third Word</label>
            <input
                type="text"
                id="word-three"
                name="word-three"
                value="Crunch"
                pattern="[A-Za-z]+"
                title="Enter one word only."
                required>

            <label for="default-word">
                Word for Numbers Not Divisible by Any of the Three
            </label>
            <input
                type="text"
                id="default-word"
                name="default-word"
                value=""
                pattern="[A-Za-z]*"
                title="Enter one word or leave this blank.">

            <button type="submit">Run Fizz Buzz</button>
        </fieldset>

    </form>

    <!-- The greeting id is updated by fizzbuzz4.js. -->
    <h3 id="greeting">Welcome!</h3>

    <!-- The output id is used by fizzbuzz4.js to display the numbered results. -->
    <section id="output">
        <p>Your results will appear here.</p>
    </section>

</main>

<footer>

    <p>
        Site designed by
        <a href="krobcreativestudio.com/index.html">
            K Rob Creative Studio
        </a>
    </p>

    <p>
        <a href="https://krobin56.github.io/"
           target="_blank"
           rel="noopener">GitHub.io</a>
        |
        <a href="https://github.com/krobin56"
           target="_blank"
           rel="noopener">GitHub</a>
        |
        <a href="https://www.freecodecamp.org/krobin56"
           target="_blank"
           rel="noopener">freeCodeCamp</a>
        |
        <a href="https://www.codecademy.com/profiles/ruby0192653476"
           target="_blank"
           rel="noopener">Codecademy</a>
        |
        <a href="https://www.linkedin.com/"
           target="_blank"
           rel="noopener">LinkedIn</a>
    </p>

</footer>

<script src="scripts/fizzbuzz4.js"></script>
<script src="https://divonbriesen.github.io/teaching/tools/standards-check.js" defer></script>

</body>

</html>
