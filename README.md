# Aura Wellness Studio – Services Booking Website

A frontend-only multi-page service booking website built for the Frontend Engineer Accelerator final project (Track A).

## Business concept
Aura Wellness Studio is a fictional wellness, beauty and self-care studio based in Trincomalee, Sri Lanka. The demonstration website allows visitors to explore treatments and complete a multi-step appointment booking flow.

## Features
- Responsive multi-page React website
- Home, About, Services, Service Details, Booking, My Bookings, Contact, Terms, Privacy and 404 pages
- Search, category filtering and sorting
- Four-step booking workflow
- Date and time selection with closed-day and booked-slot checks
- Customer detail validation, including Tamil/Sinhala name characters
- Booking confirmation reference
- Booking history and cancellation
- LocalStorage persistence
- Responsive mobile navigation
- Accessible form labels, validation messages and keyboard menu controls

## Tech stack
React, Vite, JavaScript, React Router, CSS3 and LocalStorage.

## Run locally
```bash
npm install
npm run dev
```

Create a production build:
```bash
npm run build
npm run preview
```

## Folder structure
```text
src/
  components/
  constants/
  hooks/
  pages/
  utils/
  App.jsx
  main.jsx
docs/
  BRIEF.md
  TESTING.md
  screenshots/
```

## Important demo limitations
- There is no backend, database, real calendar integration or authentication.
- Booking data is stored only in the current browser's LocalStorage.
- The confirmation is local to this demonstration; no email, SMS or WhatsApp message is sent.
- Service prices, staff names, contact details and opening hours are sample content.
- The Contact page includes an embedded Google Maps view centred on Trincomalee. Confirm the business's exact location and update the map query before final submission.
- External Unsplash images and Google Fonts require an internet connection. Replace images with locally stored, appropriately licensed images before final submission and credit them here.

## AI usage and developer contribution
This project was generated with AI assistance as a starter implementation. Review, understand, test and adapt the code before submission. Record the actual prompts used, the changes you make, and any issues you identify in `PROMPTS.md`. Do not claim unperformed work as your own.

## Credits
- Images: Unsplash source URLs are included in the service data and page components. Confirm the licence and record the final image credits before publishing.
- Fonts: DM Sans and Playfair Display, loaded from Google Fonts.
- Business details and service content: fictional demonstration content.
- GitHub repository: add your repository URL.
- Live website: add your deployed URL.
\n
## Customer accounts and service selection

- Service cards support Add to Booking.
- Selected services are stored in sessionStorage and passed into the booking flow.
- Customer registration, login, profile management and admin access use a LocalStorage-based demonstration authentication system.
- Booking and customer data are stored in the current browser's LocalStorage.
- Authentication is for demonstration purposes only and is not suitable for production use.
- No real passwords or sensitive personal information should be entered.