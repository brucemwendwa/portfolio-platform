# Portfolio Platform (React SPA)

A simple single page app I built while learning React. It shows a list of
projects, lets you search through them, and lets you add new ones with a form.

This was the summative lab for the React module.

## Features

- Landing page with a list of projects
- Search bar that filters projects as you type
- Form to add new projects to the list
- Responsive layout (looks ok on phone too)

## Components

- `App` - the main component, holds the state
- `Header` - title at the top
- `NavBar` - nav links and the toggle button for the add form
- `SearchBar` - input that filters the list
- `ProjectForm` - controlled form for adding a new project
- `ProjectList` - renders the list of cards (or an empty message)
- `ProjectCard` - one project card

## How to run it

```
npm install
npm run dev
```

Then open the URL it prints (usually http://localhost:5173).

## What I learned

- How to lift state up so multiple components can share it
- Controlled form inputs and how to handle form submit
- Filtering an array based on user input
- Passing props down and event handlers up
- How to break a UI into smaller components

## Possible improvements

- Save projects to localStorage so they don't disappear on refresh
- Add edit and delete buttons for each project
- Use React Router for separate pages (About, Contact, etc.)
- Add unit tests with Jest / React Testing Library
