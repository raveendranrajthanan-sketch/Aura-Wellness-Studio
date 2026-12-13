# Aura Wellness Studio – Services Booking Website

A responsive, frontend-only multi-page services booking website developed for the Frontend Engineer Accelerator Final Project – Track A.

## Project Overview

Aura Wellness Studio is a fictional beauty, wellness and self-care studio based in Trincomalee, Sri Lanka.

The website allows visitors to explore available treatments, compare service details and prices, and complete a multi-step appointment booking process.

**Target audience:** Adults, working professionals and local visitors looking for beauty and wellness services.

**Main purpose:** Make it easy for customers to explore services and book appointments online.

## Screenshots

### Desktop

![Aura Wellness Studio Desktop Homepage](docs/screenshots/home-desktop.png)

### Mobile

![Aura Wellness Studio Mobile Homepage](docs/screenshots/home-mobile.png)

## Features

- Responsive multi-page React website.
- Home, About, Services, Service Details and Booking pages.
- My Bookings, Contact, Terms and Conditions, Privacy Policy and 404 pages.
- Customer Login, Registration and Account pages.
- Admin Login and Dashboard demonstration pages.
- Service search, category filtering and sorting.
- Service selection using Add to Booking.
- Four-step appointment booking workflow.
- Date and time selection with closed-day and booked-slot checks.
- Customer detail validation, including Tamil and Sinhala name characters.
- Booking confirmation with a reference number.
- Booking history and cancellation.
- LocalStorage persistence for booking and demonstration customer data.
- SessionStorage for selected service information.
- Responsive mobile navigation.
- Accessible form labels, validation messages and keyboard menu controls.

## Technology Stack

| Technology | Purpose |
|---|---|
| React | User interface development |
| Vite | Development server and build tool |
| JavaScript | Application functionality |
| React Router | Page navigation |
| CSS3 | Styling and responsive layouts |
| LocalStorage | Local booking and demo data persistence |
| SessionStorage | Temporary selected service data |
| Lucide React | Icons |
| Google Fonts | DM Sans and Playfair Display |

## Getting Started

### Prerequisites

- Node.js
- npm
- A modern web browser
- Git (optional)

### Installation

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate into the project folder:

```bash
cd Aura_Wellness_Studio
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal.

### Production Build

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Project Structure

```text
Aura_Wellness_Studio/
│
├── public/
│
├── docs/
│   ├── BRIEF.md
│   ├── TESTING.md
│   └── screenshots/
│       ├── home-desktop.png
│       └── home-mobile.png
│
├── src/
│   ├── components/
│   ├── constants/
│   ├── context/
│   ├── hooks/
│   ├── pages/
│   ├── utils/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── PROMPTS.md
├── README.md
├── package.json
└── vite.config.js
```

## Booking Process

1. Browse the available wellness services.
2. Select a preferred service.
3. Choose an available appointment date and time.
4. Enter customer details.
5. Review the booking information.
6. Confirm the appointment.
7. View the booking confirmation and reference number.
8. Manage or cancel bookings through My Bookings.

## Customer and Admin Demonstration

The application includes customer registration, customer login, account management and admin demonstration pages.

These features use a frontend-only LocalStorage-based demonstration authentication system. They do not provide secure, real-world authentication.

No real passwords or sensitive personal information should be entered.

## Testing

Testing information and results are documented in:

`docs/TESTING.md`

The production build was successfully generated using:

```bash
npm run build
```

The build completed successfully. Other feature, responsive, accessibility and deployment tests should be recorded in the testing document after they have been performed.

## Important Limitations

- This is a frontend-only demonstration project.
- There is no backend server or database.
- Booking and customer demonstration data are stored in the current browser.
- Data is not synchronised between different browsers or devices.
- Authentication is not secure and is not suitable for production.
- No real payment processing is implemented.
- No email, SMS or WhatsApp booking confirmation is sent.
- Service prices, staff details, contact information and opening hours are sample content.
- The Contact page includes a Google Maps view centred on Trincomalee; the exact business location must be confirmed before publishing.
- External Unsplash images and Google Fonts require an internet connection.

## AI Usage and Developer Contribution

AI assistance was used during development to support project planning, React implementation, UI improvements, CSS adjustments, debugging and documentation.

The developer reviewed and adapted the generated code, worked on the application pages and components, corrected implementation errors, tested features and managed project changes using Git.

The actual development prompts, decisions and verification notes are documented in `PROMPTS.md`.

## Credits

- **Images:** Unsplash images used in the application. Record the final image source URLs and applicable credits before publishing.
- **Fonts:** DM Sans and Playfair Display from Google Fonts.
- **Icons:** Lucide React.
- **Business information:** Fictional business and sample service content created for this demonstration project.
- **Map:** Google Maps.
- **AI assistance:** Used for development support, debugging and documentation.

## Project Links

- **GitHub Repository:** https://github.com/raveendranrajthanan-sketch/Aura-Wellness-Studio?utm_source=chatgpt.com
- **Live Website:** https://raveendranrajthanan-sketch.github.io/Aura-Wellness-Studio/

## Developer

Aura Wellness Studio was developed as the Frontend Engineer Accelerator Final Project – Track A.
