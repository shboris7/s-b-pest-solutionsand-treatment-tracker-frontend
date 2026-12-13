# SB Pest Solutions and Treatment Tracker (Frontend)

- **Student:** Sharangabo Boris
- **Student ID:** 27009
- **Project:** SB Pest Solutions and Treatment Tracker
- **Course:** INSY 8322 Web Technology and Internet, AUCA
- **Lecturer:** Patrick DUSHIMIMANA

## About the project
This is the React frontend for the SB Pest Solutions and Treatment Tracker. It connects to a Spring Boot REST API and PostgreSQL database to digitalize the scheduling of a pest control business in Rwanda. 

## Tech Stack
- React (Vite)
- React Router (for navigation)
- Axios (for API calls)
- React inline styles / standard CSS (as permitted by exam rules)

## Backend Link
The backend for this project can be found here:
[https://github.com/shboris7/s-b-pest-solutionsand-treatment-tracker-backend](https://github.com/shboris7/s-b-pest-solutionsand-treatment-tracker-backend)

**Note:** The backend must be running on `http://localhost:8083` for this frontend to work.

## Steps to run the application locally
1. Start your Spring Boot backend on port `8083`.
2. Clone this repository and open the folder in VS Code.
3. Run `npm install` to install dependencies.
4. Run `npm run dev` to start the Vite development server.
5. Open `http://localhost:5173` in your browser.

## Features Implemented
- **R1 & R2:** API service files, Layout, Routing, Home, and 404 page.
- **R3 to R6:** Full CRUD for Treatment Types, Vans (with Free Vans filter), and Clients (with Search by Last Name).
- **R7 to R9:** Technicians list, Technician detail page (assign treatment types and change vans).
- **R10 to R12:** Service Jobs list (with status filter and color coding), Create Service Job form, Update Status buttons, and Delete.
- **R13 & R14:** Service Job details (add Treatment Log if TREATED) and Client Treatment Log History.
- **Bonus:** Dashboard Summary page showing real-time counts.

## Screenshots

### Dashboard
![Dashboard](./screenshots/dashboard.png)

### Service Jobs
![Service Jobs](./screenshots/servicejobs.png)

### Clients
![Clients](./screenshots/clients.png)

### Technicians
![Technicians](./screenshots/technicians.png)