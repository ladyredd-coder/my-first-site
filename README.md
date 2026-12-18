# Welcome to My First Website! 👋

Hey there! Thanks for stopping by my repository.

I'm currently a student at **Campus** (formerly MTI) pursuing my **Associate of Science in Information Technology (ASIT)**. This project is a huge milestone for me, as it represents the **official Capstone project** for my **DEV.140 Web Development** course, bringing together everything I've learned from start to finish! It is a multi-page site that I am building a little more each week.

## 🎓 The Capstone Project

This site serves as the culmination of the entire DEV.140 curriculum. Rather than just following tutorials, the goal of this build is to put theoretical knowledge into practical action by designing, structuring, and styling a fully functional website from scratch.

**Core skills highlighted in this build:**

- **HTML:** Semantic architecture, accessible page flow, and content organization.
- **CSS:** Responsive styling, modern layouts, and visual design fundamentals.
- **JavaScript:** Dynamic behavior, client-side interactions, and functionality.
- **Version Control & Terminal Workflow:** Managing code versions, commit histories, and repository tracking using Git and GitHub.

## 💡 The Big Picture

Every great technologist starts with a first line of code. This repository isn't just a class requirement; it is a launchpad for my hands-on portfolio as I work toward finishing my degree and mastering tech infrastructure from the ground up.

_Constructive feedback, tips, and suggestions are always welcome. Feel free to explore the files or open an issue!_

## What is in it so far

- **Three pages:** Home, Projects, and About
- **Semantic HTML** with header, nav, main, section, and footer
- Headings in order (h1, h2, h3), an image with alt text, and lists
- A wireframe of all three pages: images/updated_wireframe.png
- **CSS** in styles/style.css with type, class, and ID selectors
- A color palette of purple (#241773), gold (#9E7C0C), and light (#F7F7FB), stored as `:root` variables so every page uses the same colors
- **Google Sans Flex** for headings and **Inter** for body text
- The box model (padding, border, and margin) on the header, footer, and highlighted sections
- **Flexbox** layout for navigation, header, and footer centering
- Mobile-first **CSS Grid** with 2-column and 3-column media queries for responsive card layouts across mobile, tablet, and desktop screens
- An **accessible contact form** on the About page with linked labels, required fields, and visible error messages
- **JavaScript** in scripts/script.js, a separate file linked at the bottom of every page
- A **menu button** that opens and closes the navigation on small screens, using `querySelector`, `addEventListener`, `classList.toggle`, and `aria-expanded`
- **Contact form validation** that stops an empty or invalid submit with `preventDefault`, writes error messages into the page instead of using `alert()`, and clears each error as the visitor types
- A **contact form that sends real messages** through Web3Forms: once every box passes the checks, JavaScript sends the form with `fetch`, disables the button while it sends, and shows a thank-you message, or a friendly error message if the message can't be sent
- A **GitHub profile footnote** in the footer of the Projects page that uses `fetch` with the free GitHub API to show my name, username, and live count of public repositories, with error handling using `response.ok` and `.catch`
- **Split Hero Layouts:** Side-by-side Flexbox hero banners on the Home and About pages pairing my headshot with introductory text and call-to-action buttons (View My Projects and Contact Me)
- **Persistent Dark / Light Mode Toggle:** A theme switcher in the navigation bar that toggles `body.dark` CSS variables and remembers the visitor's choice across pages using `localStorage`. The button's label changes to say what the next click will do.
- **Interactive Project Showcase & Category Filter:** A responsive CSS Grid of real projects (DEV.140 Portfolio Website, [README Builder](https://github.com/ladyredd-coder/readme-builder): an AI skill with a PowerShell linter, and It's a Girl's World!) on the Projects page with preview screenshots, technology tags, and JavaScript filter buttons (All, Web Dev, IT & Scripting)
- **Interactive IT & Dev Toolkit Tabs:** Clickable skill category tabs (Frontend & Web, Linux & CLI, Hardware & Support) on the About page that dynamically switch visible panels using querySelectorAll, dataset, and aria-pressed
- A **live character counter** under the contact form's message box that updates on every keystroke with the `input` event, counts only real characters (not spaces) with a `for` loop, tells the visitor exactly how many more are needed, and changes its look with CSS classes instead of hard-coded colors
- **Expandable Project Case Studies:** "Case study details" buttons on the project cards that open and close a Problem / Solution / Verification panel, using a real button, `aria-expanded`, and `aria-controls`, the same pattern as the menu button

## Project structure

```text
my-first-site/
  index.html
  projects.html
  about.html
  README.md
  styles/
    style.css
  scripts/
    script.js
  images/
```

## Accessibility fixes

- Added a visible error message under each required form box and linked it with `aria-describedby`, so screen reader users hear what is wrong and sighted users see it on the page instead of relying on the browser's pop-up.
- Added a visible gold focus ring to links, form boxes, and the Send button, so keyboard users can always see where they are on the page.
- Fixed a layout overflow by correcting the element that caused it instead of hiding it with `overflow-x: hidden`, so content is not cut off at 200% zoom or on narrow screens.
- Added a meta description to my pages, so search results describe what each page is about.
- WAVE shows 0 errors and 0 contrast errors on my Home, Projects, and About pages, and every text and background pair passes WCAG AA in the WebAIM Contrast Checker.

## Design choices

- **Proximity:** Each form label sits 8px above its own box, and each label and box pair sits 24px from the next one, so every field reads as one group.
- **Similarity:** My cards and form section all share the same lavender fill and gold border, so visitors can tell at a glance which parts of the page are content boxes.

## Color palette

| Role    | Hex     | Used for                                              | Contrast (WebAIM)                                                  |
| ------- | ------- | ----------------------------------------------------- | ------------------------------------------------------------------ |
| Primary | #241773 | text, links, button, form borders                     | 13.59 to 1 on #F7F7FB, 12.28 to 1 on #EEEAF8, 14.53 to 1 on white  |
| Accent  | #9E7C0C | large heading, borders, focus ring (never small text) | 3.67 to 1 on #F7F7FB, 3.32 to 1 on #EEEAF8                         |
| Neutral | #F7F7FB | page background                                       |                                                                    |
| Surface | #EEEAF8 | cards and form section                                |                                                                    |
| White   | #FFFFFF | button text, form box fill                            | 14.53 to 1 with primary                                            |
| Error   | #B3261E | error messages                                        | 5.52 to 1 on #EEEAF8                                               |

### Dark Mode Palette (`body.dark`)

| Role    | Hex     | Used for                                    |
| ------- | ------- | ------------------------------------------- |
| Neutral | #121026 | dark page background                        |
| Surface | #1E1A3D | dark cards and form section                 |
| Primary | #F7F7FB | light text, links, buttons, form borders    |
| Accent  | #F2C94C | large heading, borders, focus ring          |
| White   | #2A2554 | form input and secondary button background  |
| Error   | #FFB4A9 | high-contrast error messages in dark mode   |

## What is coming

**Final polish and testing on every page, and my showcase presentation** as the course wraps up

## Live site

<https://ladyredd-coder.github.io/my-first-site/>
