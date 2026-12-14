"use strict";

// This script creates the introduction output and manages course fields.

const form = document.getElementById("introduction-form");
const output = document.getElementById("introduction-output");
const codeOutput = document.getElementById("code-output");

const addCourseButton = document.getElementById("add-course");
const removeCourseButton = document.getElementById("remove-course");

const htmlButton = document.getElementById("html-button");
const jsonButton = document.getElementById("json-button");
const xmlButton = document.getElementById("xml-button");

let courseCount = 1;

function getValue(id) {
    return document.getElementById(id).value.trim();
}

function getCourses() {
    const rows = document.querySelectorAll(".course-row");
    const courses = [];

    rows.forEach(function (row) {
        const code = row.querySelector(".course-code").value.trim();
        const name = row.querySelector(".course-name").value.trim();
        const reason = row.querySelector(".course-reason").value.trim();

        courses.push({
            code: code,
            name: name,
            reason: reason
        });
    });

    return courses;
}

function getIntroductionData() {
    return {
        firstName: getValue("first-name"),
        lastName: getValue("last-name"),
        displayName: getValue("display-name"),
        mascot: getValue("mascot"),
        caption: getValue("caption"),
        imageUrl: getValue("image-url"),
        imageAlt: getValue("image-alt"),
        personalBackground: getValue("personal-background"),
        professionalBackground: getValue("professional-background"),
        academicBackground: getValue("academic-background"),
        primaryComputer: getValue("primary-computer"),
        primaryLocation: getValue("primary-location"),
        alternateComputer: getValue("alternate-computer"),
        interestingItem: getValue("interesting-item"),
        quote: getValue("quote"),
        quoteAuthor: getValue("quote-author"),
        courses: getCourses()
    };
}

function buildCourseList(courses) {
    let courseItems = "";

    courses.forEach(function (course) {
        courseItems +=
            "<li><strong>" +
            course.code +
            " - " +
            course.name +
            ":</strong> " +
            course.reason +
            "</li>";
    });

    return courseItems;
}

function buildIntroductionHtml(data) {
    return (
        "<h3>" +
        data.displayName +
        " | " +
        data.mascot +
        "</h3>" +

        "<figure>" +
        "<img src=\"" +
        data.imageUrl +
        "\" alt=\"" +
        data.imageAlt +
        "\">" +
        "<figcaption>" +
        data.caption +
        "</figcaption>" +
        "</figure>" +

        "<ul>" +
        "<li><strong>Personal Background:</strong> " +
        data.personalBackground +
        "</li>" +

        "<li><strong>Professional Background:</strong> " +
        data.professionalBackground +
        "</li>" +

        "<li><strong>Academic Background:</strong> " +
        data.academicBackground +
        "</li>" +

        "<li><strong>Primary Work Computer:</strong> " +
        data.primaryComputer +
        "</li>" +

        "<li><strong>Primary Work Location:</strong> " +
        data.primaryLocation +
        "</li>" +

        "<li><strong>Alternate Computer:</strong> " +
        data.alternateComputer +
        "</li>" +

        "<li><strong>Courses I'm Taking:</strong>" +
        "<ol>" +
        buildCourseList(data.courses) +
        "</ol>" +
        "</li>" +

        "<li><strong>Something Interesting About Me:</strong> " +
        data.interestingItem +
        "</li>" +
        "</ul>" +

        "<blockquote>" +
        "<p>“" +
        data.quote +
        "”</p>" +
        "<cite>~ " +
        data.quoteAuthor +
        "</cite>" +
        "</blockquote>"
    );
}

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const data = getIntroductionData();

    output.innerHTML = buildIntroductionHtml(data);
    codeOutput.textContent = "";
});

addCourseButton.addEventListener("click", function () {
    courseCount += 1;

    const courseList = document.getElementById("course-list");

    const courseRow = document.createElement("section");
    courseRow.className = "course-row";

    courseRow.innerHTML =
        "<label for=\"course-code-" +
        courseCount +
        "\">Course Code</label>" +
        "<input type=\"text\" id=\"course-code-" +
        courseCount +
        "\" class=\"course-code\" required>" +

        "<label for=\"course-name-" +
        courseCount +
        "\">Course Name</label>" +
        "<input type=\"text\" id=\"course-name-" +
        courseCount +
        "\" class=\"course-name\" required>" +

        "<label for=\"course-reason-" +
        courseCount +
        "\">Reason</label>" +
        "<input type=\"text\" id=\"course-reason-" +
        courseCount +
        "\" class=\"course-reason\" required>";

    courseList.appendChild(courseRow);
});

removeCourseButton.addEventListener("click", function () {
    const rows = document.querySelectorAll(".course-row");

    if (rows.length > 1) {
        rows[rows.length - 1].remove();
    }
});

htmlButton.addEventListener("click", function () {
    const data = getIntroductionData();

    codeOutput.textContent = buildIntroductionHtml(data);
});

jsonButton.addEventListener("click", function () {
    const data = getIntroductionData();

    codeOutput.textContent = JSON.stringify(data, null, 2);
});

xmlButton.addEventListener("click", function () {
    const data = getIntroductionData();

    let coursesXml = "";

    data.courses.forEach(function (course) {
        coursesXml +=
            "  <course>\n" +
            "    <code>" + course.code + "</code>\n" +
            "    <name>" + course.name + "</name>\n" +
            "    <reason>" + course.reason + "</reason>\n" +
            "  </course>\n";
    });

    codeOutput.textContent =
        "<introduction>\n" +
        "  <firstName>" + data.firstName + "</firstName>\n" +
        "  <lastName>" + data.lastName + "</lastName>\n" +
        "  <displayName>" + data.displayName + "</displayName>\n" +
        "  <mascot>" + data.mascot + "</mascot>\n" +
        "  <personalBackground>" +
        data.personalBackground +
        "</personalBackground>\n" +
        "  <professionalBackground>" +
        data.professionalBackground +
        "</professionalBackground>\n" +
        "  <academicBackground>" +
        data.academicBackground +
        "</academicBackground>\n" +
        "  <courses>\n" +
        coursesXml +
        "  </courses>\n" +
        "</introduction>";
});
