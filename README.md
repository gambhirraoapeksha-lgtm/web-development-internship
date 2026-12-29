# Interactive Portfolio Website — Week 3 JavaScript

**Internship task:** The Developers Arena — Web Development Internship  
**Student:** Apeksha Gambhirrao  
**Course:** TY B.Sc. Information Technology, St. John College of Humanities and Science, University of Mumbai

## 1. Project overview

This project is an interactive, responsive personal portfolio. Its goal is to introduce the student, present skills and practice projects, and demonstrate how JavaScript can make a website more useful and engaging. The Week 3 version extends the earlier HTML/CSS portfolio with DOM manipulation, event listeners, reusable functions, client-side form validation, and local storage.

## 2. Features implemented

1. **Dark/light theme toggle:** JavaScript toggles the `dark-mode` class on the body. The selected theme is saved in `localStorage` and restored on the next visit.
2. **Responsive mobile navigation:** A menu button opens and closes the navigation on small screens. The menu closes after a navigation link is selected.
3. **Show/hide About details:** A button reveals or hides additional About content and updates its label and `aria-expanded` state.
4. **Project category filter:** The All work, Web development, and Concept buttons filter project cards by their `data-category` attribute. The visible result message updates dynamically.
5. **Contact form validation:** Name, email, and message fields are validated in JavaScript. Inline error messages and accessible invalid states are shown. The form checks fields on submit and provides feedback as the user corrects errors.
6. **Dynamic footer year:** JavaScript inserts the current year automatically.

> **Form note:** This is a front-end demonstration. A successful validation message does not send an email or store a submission. A backend or form service must be connected before using it as a real contact form.

## 3. Technologies used

- HTML5 for semantic page structure and form controls.
- CSS3 for responsive layout, visual design, and light/dark theme variables.
- JavaScript (ES6+) for DOM selection, functions, event listeners, validation, and local storage.
- Browser `localStorage` to remember the selected theme.

## 4. Project structure

```text
interactive-portfolio-week3/
├── index.html
├── style.css
├── script.js
├── README.md
├── images/
│   └── profile-illustration.svg
└── screenshots/
    └── (add your browser screenshots here)
```

## 5. Setup and run instructions

1. Download or clone this repository.
2. Open the project folder in Visual Studio Code or another code editor.
3. Confirm that `index.html`, `style.css`, and `script.js` are in the same main folder.
4. Open `index.html` in a browser, or use the VS Code Live Server extension.
5. Try the theme toggle, About button, project filters, mobile navigation, and contact form.
6. Refresh the page after changing the theme to confirm that the preference is remembered.

No package installation or build command is required.

## 6. JavaScript implementation details

### DOM manipulation

The script uses `getElementById()` and `querySelectorAll()` to select page elements. It updates text with `textContent`, changes visibility with the `hidden` property, toggles CSS classes with `classList`, and updates accessibility attributes with `setAttribute()`.

### Event handling

The project uses `addEventListener()` for `click`, `input`, `blur`, and `submit` events. This keeps JavaScript separate from HTML markup.

### Form validation logic

- Name: must contain at least 2 non-space characters.
- Email: must match a basic email pattern with text before and after `@` and a domain suffix.
- Message: must contain at least 10 non-space characters.
- If a field is invalid, its border and inline error message are updated.
- If all fields are valid, the page displays a success-style validation message and clearly explains that no email is sent by this demo.

### Reusable functions

Reusable functions include `applyTheme()`, `toggleTheme()`, `closeMenu()`, `toggleAboutDetails()`, `filterProjects()`, `setFieldError()`, and `validateField()`. The `validateForm()` function coordinates form submission checks.

### Local storage

The theme is stored under the key `portfolioTheme` with a value of `light` or `dark`. The script reads this value when the page loads.

## 7. Testing evidence

Use the following test cases and record the actual result in your browser:

| Test | Action | Expected result |
|---|---|---|
| Theme toggle | Click the moon/sun button | Theme changes; refresh keeps the selected theme |
| Mobile menu | Resize to a narrow screen and click menu | Navigation opens; selecting a link closes it |
| About details | Click the About details button twice | Extra paragraph appears, then hides |
| Project filter | Select Concept, then All work | Only concept card appears; All work restores both cards |
| Empty form | Submit with all fields empty | Name, email, and message errors appear |
| Invalid email | Enter `hello` as email and submit | Email validation error appears |
| Short message | Enter fewer than 10 characters and submit | Message validation error appears |
| Valid form | Enter a name, valid email, and message of 10+ characters | Validation success feedback appears; no email is sent |

## 8. Screenshots

Capture screenshots from your own browser after testing the features and save them in the `screenshots/` folder. Suggested filenames:

- `home-light.png` — top section in light mode.
- `home-dark.png` — top section in dark mode.
- `projects-filter.png` — Concept filter selected.
- `contact-validation.png` — contact form showing validation errors.
- `contact-valid.png` — valid form feedback.

These should be genuine screenshots of the running project. Do not submit placeholder images as testing evidence.

## 9. Learning outcome

Through this task, I practised linking an external JavaScript file, selecting and updating DOM elements, writing reusable functions, responding to user events, validating form inputs, using browser local storage, and testing interactive website behaviour.

## 10. Before submission

- Replace the sample email address in `index.html` with the email address you want to display, or remove the email note after updating it.
- Check that your personal details and project descriptions are accurate.
- Capture and add your own screenshots to `screenshots/`.
- Push all files and folders to the Week 3 GitHub repository (or the existing internship repository if your mentor asked you to continue using it).
