const buttons = document.querySelectorAll("nav button");
const pages = document.querySelectorAll(".page");

buttons.forEach(function(button) {
    button.addEventListener("click", function() {
        const sectionId = button.dataset.section;

        pages.forEach(function(page) {
            page.classList.remove("active");
        });

        document.getElementById(sectionId).classList.add("active");
    });
});
