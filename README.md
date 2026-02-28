# React Demo App – Technical Interview Task

## Overview
This is a simple React web application built to demonstrate best practices in React development, including functional components, Hooks, Context API, API integration, responsive UI, and basic testing. The app consists of three pages: **Login**, **Main (List View with Search)**, and **Detail Page**.

The app fetches data from a public REST API ([JSONPlaceholder](https://jsonplaceholder.typicode.com)) and provides a clean and interactive user experience.

## Features

### 1. Login Page
- Phone number input field with basic validation:
  - Required field
  - Must start with a country code (e.g., +254)
- Mock login logic (e.g., accepts +254712345678 as valid)
- Redirects to Main Page on successful login
- Shows error messages for invalid input

### 2. Main Page
- Displays a list of items from the public API (users or posts)
- Search bar dynamically filters items as the user types
- Clicking on an item navigates to the Detail Page

### 3. Detail Page
- Displays detailed information for the selected item
- Includes a button to return to the Main Page

## Technical Details
- **Framework:** React (JavaScript)
- **State Management:** Redux Toolkit 
- **UI:** chakra ui
- **Routing:** React Router
- **Data Source:** [JSONPlaceholder API](https://jsonplaceholder.typicode.com)
- **Persistence:** Optional `localStorage` for login state
- **Testing:** Jest and React Testing Library

## File Structure
src/
│
├── app/
│   └── store.js           # Redux store setup
│
├── features/
│   └── auth/
│       └── authSlice.js   # Authentication slice (Redux)
│
├── components/
│   └── Navbar.jsx          # Navigation bar component
│
├── pages/
│   ├── Login.jsx           # Login page
│   ├── Main.jsx            # Main page (users list + search)
│   └── Detail.jsx          # User detail page
│
├── services/
│   └── api.js             # Axios API calls
│
├── App.jsx                # Root App component
└── main.jsx               # Entry point (ReactDOM render)
