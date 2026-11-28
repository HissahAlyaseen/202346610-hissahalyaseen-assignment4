# Hissah Alyaseen # Assignment 4 – Personal Portfolio Website

**Student:** Hissah Alyaseen  
**Student ID:** 202346610  
**Course:** SWE 363 – Web Engineering  
**University:** King Fahd University of Petroleum and Minerals (KFUPM)

## 1. Project Overview

This project is my personal portfolio website, developed as part of SWE 363. It presents my background, projects, technical interests, and public GitHub repositories.

Assignment 4 builds on my previous portfolio assignments, with a focus on professional design, responsive layout, interactive features, and user experience.

**Live Website:**  
https://hissahalyaseen.github.io/202346610-hissahalyaseen-assignment4/

**GitHub Repository:**  
https://github.com/HissahAlyaseen/202346610-hissahalyaseen-assignment4

## 2. Main Features

- **Responsive Design:** The layout adapts to different screen sizes.
- **Dark Mode:** Users can change the website theme, and their preference is saved using localStorage.
- **Dynamic Greeting:** A greeting changes based on the time of day.
- **Interactive Project Details:** Show Details and Hide Details buttons display additional project information.
- **Explore My Interests:** Visitors can select Cybersecurity, Networking, or Web Development to explore my technical interests.
- **GitHub API Integration:** Public repositories are retrieved from my GitHub profile.
- **Filtering and Sorting:** Visitors can filter repositories by programming language and sort them by name, stars, or recent updates.
- **Contact Form Validation:** The form checks user input and displays helpful feedback.
- **Error Handling:** The GitHub section displays an error message and retry option if repository data cannot be loaded.

## 3. Technologies Used

- HTML5 – Website structure
- CSS3 – Styling, layouts, and responsive design
- JavaScript – Dynamic content and interactions
- GitHub REST API – Repository information
- localStorage – Theme preference
- Git and GitHub – Version control
- GitHub Pages – Website deployment

## 4. How to Run the Project Locally

**Option 1: Download the project**

1. Open the GitHub repository.
2. Click **Code**, then **Download ZIP**.
3. Extract the downloaded folder.
4. Open `index.html` in a web browser.

**Option 2: Clone the repository**

```bash
git clone https://github.com/HissahAlyaseen/202346610-hissahalyaseen-assignment4.git
cd 202346610-hissahalyaseen-assignment4
```

Then open `index.html` in a browser.

An internet connection is needed to load public repositories from the GitHub API.

## 5. How to Use the Website

Use the navigation menu to move between sections. Visit Featured Projects and select **Show Details** to read more about each project.

In Explore My Interests, select a topic to update the displayed information.

In My GitHub Repositories, use the dropdown menus to filter and sort projects.

Use the Dark Mode button to change the website appearance.

The Contact Me form demonstrates client-side validation only. **It does not send messages or store submissions on a server.**

## 6. Project Structure

```text
202346610-hissahalyaseen-assignment4/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── script.js
├── assets/
│   └── images/
├── docs/
│   ├── technical-documentation.md
│   └── ai-usage-report.md
└── README.md
```

## 7. Innovation

The **Explore My Interests** feature is a personal interactive section developed for Assignment 4. Instead of displaying my interests as static text, visitors can select a technical field and explore related information dynamically.

The updated visual design also introduces a more professional layout and clearer organization.

## 8. AI Usage

I used **ChatGPT (GPT-6)** to assist with reviewing requirements, generating and improving code, debugging design issues, and preparing documentation.

I reviewed the suggestions, integrated the code into my project, and checked the website after deployment. A detailed explanation of AI assistance is provided in `docs/ai-usage-report.md`.

## 9. Limitations and Future Improvements

The contact form currently performs validation without sending messages. A future improvement would be to connect it to a secure backend service.

Other possible improvements include adding more projects, expanding the interests section, and further accessibility and performance testing.

## 10. Author

**Hissah Alyaseen**  
Computer Science Student  
King Fahd University of Petroleum and Minerals