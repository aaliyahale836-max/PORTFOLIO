function toggleTheme() {
    document.body.classList.toggle("dark-mode");

    const button = document.getElementById("themeToggle");

    if (document.body.classList.contains("dark-mode")) {
        button.textContent = "☀️ Light Mode";
    } else {
        button.textContent = "🌙 Dark Mode";
    }
}

document.getElementById("themeToggle")
    .addEventListener("click", toggleTheme);
function displayGreeting() {
    const hour = new Date().getHours();
    let greeting;

    if (hour < 12) {
        greeting = "Good morning!";
    } else if (hour < 18) {
        greeting = "Good afternoon!";
    } else {
        greeting = "Good evening!";
    }

    document.getElementById("welcomeMessage").textContent =
        greeting + " Welcome to my portfolio.";
}

displayGreeting();
const slides = document.querySelectorAll("#roboticsGallery img");
let currentSlide = 0;

function showSlide(index) {
    slides.forEach(function(image, position) {
        image.style.display =
            position === index ? "block" : "none";
    });
}

document.getElementById("nextSlide")
    .addEventListener("click", function() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    });

document.getElementById("prevSlide")
    .addEventListener("click", function() {
        currentSlide =
            (currentSlide - 1 + slides.length) % slides.length;
        showSlide(currentSlide);
    });

showSlide(currentSlide);
function filterTable() {
    const search = document.getElementById("tableSearch")
        .value.toLowerCase();

    const rows = document.querySelectorAll("table tr");

    rows.forEach(function(row) {
        if (row.querySelector("td")) {
            const text = row.textContent.toLowerCase();

            row.style.display =
                text.includes(search) ? "" : "none";
        }
    });
}

document.getElementById("tableSearch")
    .addEventListener("input", filterTable);
const backToTop = document.getElementById("backToTop");

function checkScroll() {
    if (window.scrollY > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
}

window.addEventListener("scroll", checkScroll);

backToTop.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

checkScroll();