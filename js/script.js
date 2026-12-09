// Greeting based on current time

const greeting = document.getElementById("greeting");
const hour = new Date().getHours();

if (hour < 12) {
    greeting.textContent = "Good Morning!";
}
else if (hour < 17) {
    greeting.textContent = "Good Afternoon!";
}
else {
    greeting.textContent = "Good Evening!";
}


// Display current year

document.getElementById("year").textContent =
    new Date().getFullYear();


// Dark and Light Theme

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.textContent = "☀";
        localStorage.setItem("theme", "dark");
    }
    else {
        themeBtn.textContent = "☾";
        localStorage.setItem("theme", "light");
    }

});


// Load saved theme

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    themeBtn.textContent = "☀";
}


// Skills using JavaScript Array

const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "Python",
    "SQL",
    "Git & GitHub"
];

const skillsGrid = document.getElementById("skillsGrid");

skills.forEach(function(skill) {

    const card = document.createElement("div");

    card.className = "skill-card";

    card.innerHTML = `
        <h3>${skill}</h3>
        <p>Learning and Practising</p>
    `;

    skillsGrid.appendChild(card);

});


// Projects using JavaScript Array

const projects = [

    {
        title: "Personal Portfolio",
        type: "Web",
        icon: "💻",
        description: "A personal portfolio website created using HTML, CSS and JavaScript."
    },

    {
        title: "Python Programs",
        type: "Python",
        icon: "🐍",
        description: "Beginner Python programs using loops, functions and conditions."
    },

    {
        title: "Student Record System",
        type: "Web",
        icon: "📚",
        description: "A simple student record page created using HTML, CSS and JavaScript."
    }

];


// Display Projects

const projectsGrid = document.getElementById("projectsGrid");

function displayProjects(filter = "All") {

    projectsGrid.innerHTML = "";

    const filteredProjects = projects.filter(function(project) {

        return filter === "All" || project.type === filter;

    });

    filteredProjects.forEach(function(project) {

        const card = document.createElement("div");

        card.className = "project-card";

        card.innerHTML = `
            <div class="project-icon">${project.icon}</div>
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <p><strong>Category:</strong> ${project.type}</p>
        `;

        projectsGrid.appendChild(card);

    });

}

displayProjects();


// Project Filter Buttons

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        displayProjects(button.dataset.filter);

    });

});


// Contact Form Validation

const contactForm = document.getElementById("contactForm");

const formMsg = document.getElementById("formMsg");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("msg").value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name.length < 3) {

        formMsg.textContent = "Please enter a valid name.";

    }

    else if (!emailPattern.test(email)) {

        formMsg.textContent = "Please enter a valid email.";

    }

    else if (message.length < 10) {

        formMsg.textContent = "Message must contain at least 10 characters.";

    }

    else {

        formMsg.textContent = "Thank you, " + name + "! Your message is ready.";

        contactForm.reset();

    }

});


// Mobile Navigation Menu

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function() {

    navLinks.classList.toggle("open");

});


// Close menu after clicking a link

document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("open");

    });

});


// Back to Top Button

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {

        backToTop.style.display = "block";

    }

    else {

        backToTop.style.display = "none";

    }

});

backToTop.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});