# Udacity Front-End Web Developer: Personal Portfolio Project

A fully responsive, modern developer portfolio website built with HTML5, CSS3, and Vanilla JavaScript. Features a dynamic project spotlight carousel, local data fetching, and an interactive contact form with real-time feedback.

## Features

- **Dynamic Content Loading**: Projects and "About Me" information are dynamically rendered from local JSON configurations ([projectsData.json](file:///Users/smart/Documents/Front-end/2project/projectsData.json) and [aboutMeData.json](file:///Users/smart/Documents/Front-end/2project/aboutMeData.json)).
- **Project Carousel**: Navigate between projects with custom slider controls that adjust orientation based on screen size (vertical on desktop, horizontal on mobile).
- **Responsive Layout**: Designed mobile-first, ensuring an optimal viewing experience across all devices.
- **Validated Contact Form**: Real-time validation for email address format and character limit tracking (max 300 characters) for user messages.

## Tech Stack

- **Structure**: HTML5
- **Styling**: Vanilla CSS3 (Custom responsive styles, Normalize.css reset)
- **Logic**: Vanilla JavaScript (ES6+)

## Project Structure

- `index.html` - Main entry point and layout markup.
- `scripts.js` - Project loading logic, carousel sliders, and contact form validation.
- `projectsData.json` - JSON database containing project details (names, descriptions, images, and links).
- `aboutMeData.json` - JSON file configuring bio content and headshot image path.
- `css/` - External stylesheets including layout structure (`styles.css`) and reset sheets (`normalize.css`).
- `images/` - Asset folder containing project preview screenshots and page graphics.

---
*Built as a project for the Udacity Front-End Web Developer Nanodegree.*
