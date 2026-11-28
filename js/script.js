
"use strict";

/* ==================================
   1. Greeting and Footer
================================== */

const hour = new Date().getHours();
const greetingText = document.getElementById("greeting-text");

if (hour < 12) {
    greetingText.textContent = "☀️ Good morning! Welcome to my portfolio.";
} else if (hour < 18) {
    greetingText.textContent = "🌤️ Good afternoon! Welcome to my portfolio.";
} else {
    greetingText.textContent = "🌙 Good evening! Welcome to my portfolio.";
}

document.getElementById("current-year").textContent =
    new Date().getFullYear();


/* ==================================
   2. Show / Hide Project Details
================================== */

const detailButtons = document.querySelectorAll(".details-btn");

detailButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const details = button.nextElementSibling;

        details.classList.toggle("show");

        const isVisible = details.classList.contains("show");

        button.textContent = isVisible
            ? "Hide Details"
            : "Show Details";

        button.setAttribute("aria-expanded", String(isVisible));

    });

});


/* ==================================
   3. Dark / Light Mode
================================== */

const themeButton = document.getElementById("theme-toggle");

// Read the saved theme safely
let savedTheme = "light";

try {
    savedTheme = localStorage.getItem("portfolio-theme") || "light";
} catch (error) {
    console.warn("Theme storage is unavailable.", error);
}

function applyTheme(theme) {

    const isDark = theme === "dark";

    document.body.classList.toggle("dark-mode", isDark);

    themeButton.textContent = isDark
        ? "☀️ Light Mode"
        : "🌙 Dark Mode";

    themeButton.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
    );
}

// Restore the user's saved preference
applyTheme(savedTheme);

themeButton.addEventListener("click", function () {

    const nextTheme = document.body.classList.contains("dark-mode")
        ? "light"
        : "dark";

    applyTheme(nextTheme);

    try {
        localStorage.setItem("portfolio-theme", nextTheme);
    } catch (error) {
        console.warn("Could not save theme preference.", error);
    }

});


/* ==================================
   4. Innovation: My Interests
================================== */

// Each interest has its own description and learning goals.
const interests = {

    cyber: {
        title: "Cybersecurity",
        description:
            "I am interested in learning how to protect systems, networks, and digital information. Cybersecurity combines problem-solving, analytical thinking, and technical knowledge.",
        points: [
            "System security",
            "Security fundamentals",
            "Protecting digital information"
        ]
    },

    network: {
        title: "Networking",
        description:
            "Networking interests me because it explains how devices communicate and exchange data. I enjoy understanding network protocols, routing, and network troubleshooting.",
        points: [
            "Network protocols",
            "Routing and communication",
            "Network configuration and troubleshooting"
        ]
    },

    web: {
        title: "Web Development",
        description:
            "Web development allows me to turn ideas into working applications. Through my coursework, I have practiced creating interactive websites using HTML, CSS, and JavaScript.",
        points: [
            "Responsive design",
            "JavaScript interactions",
            "Building useful web applications"
        ]
    }

};

const interestTabs = document.querySelectorAll(".interest-tab");

const interestTitle = document.getElementById("interest-title");
const interestDescription = document.getElementById("interest-description");
const interestPoints = document.getElementById("interest-points");

function showInterest(key) {

    const selectedInterest = interests[key];

    if (!selectedInterest) {
        return;
    }

    // Update the displayed information
    interestTitle.textContent = selectedInterest.title;
    interestDescription.textContent = selectedInterest.description;

    interestPoints.replaceChildren();

    selectedInterest.points.forEach(function (point) {

        const item = document.createElement("li");
        item.textContent = point;

        interestPoints.appendChild(item);

    });

    // Update active buttons and accessibility state
    interestTabs.forEach(function (tab) {

        const isActive = tab.dataset.interest === key;

        tab.classList.toggle("active", isActive);
        tab.setAttribute("aria-pressed", String(isActive));

    });

}

interestTabs.forEach(function (tab) {

    tab.addEventListener("click", function () {
        showInterest(tab.dataset.interest);
    });

});


/* ==================================
   5. GitHub API Integration
================================== */

const githubUsername = "HissahAlyaseen";

const githubReposContainer =
    document.getElementById("github-repos");

const githubStatus =
    document.getElementById("github-status");

const languageFilter =
    document.getElementById("language-filter");

const repoSort =
    document.getElementById("repo-sort");

const retryButton =
    document.getElementById("retry-github");

let repositories = [];

// Fetch real public repositories from GitHub.
async function loadGitHubRepositories() {

    githubStatus.textContent = "Loading repositories...";
    retryButton.hidden = true;
    githubReposContainer.replaceChildren();

    try {

        const response = await fetch(
            `https://api.github.com/users/${githubUsername}/repos?per_page=100`,
            {
                headers: {
                    "Accept": "application/vnd.github+json"
                }
            }
        );

        if (!response.ok) {
            throw new Error(`GitHub request failed: ${response.status}`);
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
            throw new Error("Invalid API response.");
        }

        // Do not display forked repositories.
        repositories = data.filter(function (repo) {
            return !repo.fork;
        });

        createLanguageOptions();
        displayRepositories();

        githubStatus.textContent =
            `${repositories.length} public repositories loaded successfully.`;

    } catch (error) {

        console.error("GitHub API error:", error);

        githubStatus.textContent =
            "Sorry, repositories could not be loaded. Please try again.";

        githubReposContainer.replaceChildren();
        retryButton.hidden = false;

    }

}


/* ==================================
   6. Create Language Options
================================== */

function createLanguageOptions() {

    languageFilter.replaceChildren(
        new Option("All Languages", "all")
    );

    const languages = [...new Set(
        repositories
            .map(function (repo) {
                return repo.language;
            })
            .filter(Boolean)
    )];

    languages.sort();

    languages.forEach(function (language) {

        const option = new Option(language, language);
        languageFilter.appendChild(option);

    });

}


/* ==================================
   7. Complex Logic: Filter + Sort
================================== */

function displayRepositories() {

    let filteredRepositories = [...repositories];

    const selectedLanguage = languageFilter.value;
    const selectedSort = repoSort.value;

    // Filter by programming language.
    if (selectedLanguage !== "all") {

        filteredRepositories = filteredRepositories.filter(function (repo) {
            return repo.language === selectedLanguage;
        });

    }

    // Sort using the user's selected rule.
    if (selectedSort === "name") {

        filteredRepositories.sort(function (a, b) {
            return a.name.localeCompare(b.name);
        });

    } else if (selectedSort === "stars") {

        filteredRepositories.sort(function (a, b) {
            return b.stargazers_count - a.stargazers_count;
        });

    } else {

        filteredRepositories.sort(function (a, b) {
            return new Date(b.updated_at) - new Date(a.updated_at);
        });

    }

    renderRepositories(filteredRepositories);

}


/* ==================================
   8. Render GitHub Repository Cards
================================== */

// Escape text received from the external API.
function escapeHTML(value) {

    const element = document.createElement("div");
    element.textContent = String(value);

    return element.innerHTML;

}

// Only allow GitHub HTTPS links.
function safeGitHubURL(value) {

    try {

        const url = new URL(value);

        if (
            url.protocol === "https:" &&
            url.hostname === "github.com"
        ) {
            return url.href;
        }

    } catch (error) {
        console.warn("Invalid repository URL.", error);
    }

    return `https://github.com/${githubUsername}`;

}

function renderRepositories(repoList) {

    githubReposContainer.replaceChildren();

    if (repoList.length === 0) {

        const emptyMessage = document.createElement("p");

        emptyMessage.textContent =
            "No repositories match the selected language.";

        githubReposContainer.appendChild(emptyMessage);
        return;

    }

    repoList.forEach(function (repo) {

        const card = document.createElement("article");
        card.className = "repo-card";

        const description =
            repo.description || "No description available.";

        const language =
            repo.language || "Not specified";

        const updatedDate = new Date(
            repo.updated_at
        ).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric"
        });

        card.innerHTML = `
            <h3>${escapeHTML(repo.name)}</h3>

            <p>${escapeHTML(description)}</p>

            <div class="repo-info">
                <span>💻 ${escapeHTML(language)}</span>
                <span>⭐ ${repo.stargazers_count}</span>
                <span>Updated: ${updatedDate}</span>
            </div>

            <a href="${safeGitHubURL(repo.html_url)}"
               target="_blank"
               rel="noopener noreferrer">
                View Repository ↗
            </a>
        `;

        githubReposContainer.appendChild(card);

    });

}

// Register events only once.
languageFilter.addEventListener("change", displayRepositories);

repoSort.addEventListener("change", displayRepositories);

retryButton.addEventListener("click", loadGitHubRepositories);

// Start loading when the page opens.
loadGitHubRepositories();


/* ==================================
   9. Contact Form Validation
================================== */

const contactForm =
    document.getElementById("contact-form");

const formMessage =
    document.getElementById("form-message");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    // Rule 1: all fields are required.
    if (name === "" || email === "" || message === "") {

        showFormMessage(
            "Please fill in all fields.",
            "error"
        );

        return;
    }

    // Rule 2: name must have at least two characters.
    if (name.length < 2) {

        showFormMessage(
            "Please enter a name with at least 2 characters.",
            "error"
        );

        return;
    }

    // Rule 3: check email format.
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        showFormMessage(
            "Please enter a valid email address.",
            "error"
        );

        return;
    }

    // Rule 4: message must contain at least ten characters.
    if (message.length < 10) {

        showFormMessage(
            "Your message must contain at least 10 characters.",
            "error"
        );

        return;
    }

    // This is a demo form; no message is sent to a server.
    showFormMessage(
        "Your message passed validation! This demo does not send emails.",
        "success"
    );

    contactForm.reset();

});


/* ==================================
   10. User Feedback Helper
================================== */

function showFormMessage(message, type) {

    formMessage.textContent = message;
    formMessage.className = type;

}
