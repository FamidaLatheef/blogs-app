# Blogs & Users SPA

## Overview
This is a Single Page Application (SPA) built with **React** that displays a list of blogs and users. The app fetches live data from public APIs (`jsonplaceholder.typicode.com`) and allows users to view detailed information about each blog and user.  

---

## Features
- View all blogs with a short preview of their content.
- Click **View** to see full blog details along with the author.
- View a list of all users with name and email.
- Click **View Details** to see detailed user information and all blogs created by that user.
- SPA routing implemented using **React Router**.
- Simple and responsive UI using **Bootstrap**.

---

## Folder Structure
src/
├─ components/
│ ├─ Header.jsx
│ ├─ Footer.jsx
│ ├─ BlogItem.jsx
│ ├─ BlogList.jsx
│ ├─ BlogDetails.jsx
│ ├─ Users.jsx
│ └─ UserDetails.jsx
├─ App.js
└─ index.js


---

## Technologies Used
- React.js
- React Router (`react-router-dom`)
- Fetch API for HTTP requests
- JSONPlaceholder (fake REST API)

---

## API Endpoints Used
- **Fetch all blogs**: `https://jsonplaceholder.typicode.com/posts`
- **Fetch blog details**: `https://jsonplaceholder.typicode.com/posts/{id}`
- **Fetch all users**: `https://jsonplaceholder.typicode.com/users`
- **Fetch user details**: `https://jsonplaceholder.typicode.com/users/{id}`
- **Fetch blogs by user**: `https://jsonplaceholder.typicode.com/users/{id}/posts`

---

## Routes
- `/` → Blog List  
- `/blog/:id` → Blog Details  
- `/users` → Users List  
- `/user/:id` → User Details  

---

## How to Run
1. Clone or download the project.  
2. Open terminal in project folder: `C:\Users\LENOVO\blogs-app`  
3. Install dependencies:

```bash
npm install
Start the app:

npm start


Open http://localhost:3000
 in your browser.