# Technical Documentation – Assignment 4

**Student:** Hissah Alyaseen  
**Student ID:** 202346610  
**Course:** SWE 363 – Web Engineering

## 1. Introduction

This document explains the technical implementation of my personal portfolio website for Assignment 4.

The website was developed using HTML, CSS, and JavaScript. It builds on my previous assignments and includes a redesigned interface, interactive features, GitHub API integration, and improved error handling.

**Live Website:**  
https://hissahalyaseen.github.io/202346610-hissahalyaseen-assignment4/

## 2. Project Architecture

The project uses a simple client-side architecture. It does not require a backend server.

The main files are:

| File | Purpose |
|---|---|
| `index.html` | Defines the website structure and content |
| `css/styles.css` | Controls colors, layout, responsiveness, and animations |
| `js/script.js` | Handles interactions, validation, and API requests |
| `assets/images/` | Stores project images |
| `README.md` | Provides an overview and setup instructions |
| `docs/` | Contains technical documentation and AI usage information |

The browser loads the HTML page, applies CSS styles, and executes JavaScript to provide interactive behavior.

## 3. Main Website Sections

### 3.1 Header and Navigation

The navigation bar provides links to About, Projects, Interests, GitHub, and Contact.

The website uses section IDs, allowing visitors to move directly to a selected section without opening another page.

### 3.2 Hero Section

The Hero section introduces me as a Computer Science student at KFUPM.

It includes a dynamic greeting generated using JavaScript based on the current hour.

### 3.3 Featured Projects

This section displays selected projects in individual cards.

Each card contains a project image, title, description, and Show Details button.

JavaScript controls the additional information. When a visitor clicks Show Details, the corresponding text becomes visible. Clicking Hide Details hides it again.

### 3.4 Explore My Interests

This is the new interactive feature introduced in Assignment 4.

Visitors can select one of three technical interests:

- Cybersecurity
- Networking
- Web Development

JavaScript stores information about these interests in an object. When a button is clicked, the website updates the title, description, and learning points without reloading the page.

The selected button also changes appearance to help users identify the active interest.

### 3.5 GitHub Repositories

This section displays my public GitHub repositories using the GitHub REST API.

Visitors can filter repositories by programming language and sort them by:

- Recently Updated
- Name
- Stars

### 3.6 Contact Form

The contact form contains three fields: name, email, and message.

JavaScript validates the input and displays feedback.

The form is a client-side demonstration. It does not send messages to a server.

## 4. JavaScript Implementation

### 4.1 DOM Manipulation

JavaScript uses the Document Object Model (DOM) to access and update HTML elements.

DOM manipulation is used for the greeting, project details, interests section, GitHub repositories, and form feedback.

### 4.2 Event Handling

Event listeners respond to user actions, including:

- Clicking Show Details or Hide Details
- Switching between light and dark mode
- Selecting an interest
- Changing repository filters and sorting options
- Submitting the contact form
- Retrying a failed GitHub request

These interactions update the page without requiring a full reload.

### 4.3 Dark Mode and localStorage

The theme toggle changes the website between light and dark mode.

The selected preference is stored using `localStorage`, allowing the browser to remember the visitor's choice when the page is opened again.

The JavaScript implementation also handles possible storage access errors.

### 4.4 GitHub API Integration

The application retrieves repository information from:

`https://api.github.com/users/HissahAlyaseen/repos?per_page=100`

JavaScript uses `fetch()` and asynchronous programming to request data.

The main process is:

1. Request repository information from GitHub.
2. Check whether the request succeeded.
3. Read the JSON response.
4. Remove forked repositories from the displayed results.
5. Build the programming-language filter.
6. Sort and filter the repository list.
7. Display the results as repository cards.

Repository names, languages, dates, and other available details come from the API response.

### 4.5 Error Handling

The GitHub API request uses `try/catch` to handle failures.

If repository information cannot be loaded, the website shows a helpful error message and a Try Again button instead of leaving the section empty without explanation.

The repository rendering logic also escapes text before inserting it into HTML and checks GitHub repository URLs before creating links.

### 4.6 Form Validation

The contact form checks whether:

- The name has at least two characters.
- The email follows a valid email-address format.
- The message contains at least ten characters.
- Required fields are not empty.

If the input is invalid, the website displays an error message.

If the input passes validation, the website displays a success message explaining that the form does not actually send an email.

## 5. CSS and Responsive Design

The stylesheet provides a consistent visual design through colors, typography, spacing, cards, and buttons.

The website uses CSS Grid and Flexbox to organize content.

Media queries adjust the layout for smaller screens, including changes to the navigation, project cards, and other multi-column sections.

The design also includes:

- Hover effects
- Visible keyboard focus styles
- Light and dark color themes
- Responsive spacing
- Reduced-motion support for visitors who prefer less animation

## 6. Performance and Accessibility

Several techniques are included to improve the website.

**Performance:**

- Project images use lazy loading.
- JavaScript is loaded with the `defer` attribute.
- The website uses plain HTML, CSS, and JavaScript without a large frontend framework.
- Repository information is requested asynchronously.

**Accessibility:**

- Semantic HTML elements organize the page.
- Images include alternative text.
- Form fields have associated labels.
- Buttons have descriptive text.
- ARIA attributes communicate expanded states and selected interests.
- Status messages communicate form feedback and repository loading results.
- Keyboard focus styles help navigation.

These features support usability, although full accessibility compliance has not been formally audited.

## 7. Deployment

The project is deployed using GitHub Pages.

The deployment process is:

1. Commit changes using Git.
2. Push changes to the GitHub repository.
3. GitHub Pages publishes the website from the `main` branch.
4. Visitors access the live portfolio through its public URL.

During development, I encountered a display issue after updating the HTML, CSS, and JavaScript files.

I investigated the problem and updated the asset references with version query strings so browsers could request the updated files instead of continuing to use cached copies.

## 8. Testing and Verification

The website should be checked using the following manual test cases:

| Test | Expected Result |
|---|---|
| Navigation links | Move to the selected section |
| Show Details | Display additional project information |
| Hide Details | Hide the additional information |
| Interest buttons | Update the displayed interest content |
| Dark Mode | Change the theme |
| Refresh after theme change | Keep the previously selected theme |
| GitHub repository loading | Display available public repositories |
| Language filter | Display repositories matching the selected language |
| Repository sorting | Reorder the displayed repositories |
| Empty contact fields | Display a validation error |
| Invalid email | Display a validation error |
| Valid form input | Display a validation success message |
| Small-screen layout | Adapt without unwanted horizontal scrolling |

These are verification cases for the final review. Browser and device compatibility should also be checked before submission.

## 9. Challenges and Solutions

### Challenge 1: Updating the Website Design

Moving from the previous portfolio layout to a more professional design required updating multiple HTML sections, CSS rules, and JavaScript interactions.

**Solution:** I organized the interface into clear sections with reusable CSS classes and separate JavaScript functionality.

### Challenge 2: Cached CSS and JavaScript Files

After deployment, the updated page did not initially display with the expected styling.

**Solution:** I updated the file references using version query strings and refreshed the deployed website to load the latest assets.

### Challenge 3: External API Availability

The GitHub repository section depends on an external service that may occasionally be unavailable or return an error.

**Solution:** I included error handling, user feedback, and a retry option.

## 10. Innovation

The main innovation in Assignment 4 is the Explore My Interests feature.

This feature presents my technical interests through interactive buttons instead of static paragraphs.

It combines JavaScript objects, event handling, DOM manipulation, and dynamic content updates.

It also gives the portfolio a more personal character by connecting the interactive content to my academic interests.

## 11. Limitations and Future Improvements

The current application has several limitations:

- The contact form validates input but cannot send messages.
- GitHub repository data depends on the availability and rate limits of the GitHub API.
- The website does not include a database or authentication system.
- Cross-browser, mobile-device, performance, and accessibility testing can be expanded further.

Possible improvements include connecting the contact form to a backend service, adding detailed project case studies, and performing more formal usability and accessibility testing.

## 12. Conclusion

Assignment 4 brings together the skills I practiced in Web Engineering, including HTML, CSS, JavaScript, DOM manipulation, API integration, validation, and deployment.

The final portfolio provides a responsive personal website with interactive features and room for future development.

Additional information about AI assistance is documented separately in `docs/ai-usage-report.md`.
