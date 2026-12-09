# StayHub

StayHub is a full-stack accommodation booking platform built with the MERN stack. Hosts can list properties with photos, and guests can search, filter, book stays for chosen dates, manage or cancel their bookings, and rate their stay.

**Live demo:** [stayhub-1-1t03.onrender.com](https://stayhub-1-1t03.onrender.com)

## Features

**Authentication**
- Sign up, log in and log out with bcrypt-hashed passwords.
- JWT stored in an `httpOnly` cookie (7-day expiry), verified by an auth middleware on protected API routes.
- Protected client routes that send logged-out users to the login page.

**Listings**
- Create a listing through a guided three-step flow: basic details, category, and a preview before publishing.
- Each listing has a title, description, rent, city, landmark, category and three photos.
- Eight categories: flat, room, pool house, cabins, shops, PG, farm house and villa.
- Photos are uploaded with Multer and stored on Cloudinary.
- Hosts can see their own listings on a "My Listings" page, and update or delete a listing from its details page.

**Search and browse**
- The home page lists all properties, newest first.
- Filter by category from the navbar.
- Search by title, city or landmark. Matching is case-insensitive and debounced by 500 ms.

**Bookings**
- Choose check-in and check-out dates on a listing page; the total rent is calculated from the number of nights.
- The server rejects invalid date ranges and blocks overlapping bookings for the same listing, so a property cannot be double-booked.
- Guests can view and cancel their bookings.
- Hosts can see the bookings made on their properties.
- A confirmation page shows the booking ID, host email and total rent, with a 1-5 star rating for the stay.

## Tech Stack

| Layer | Technologies |
| --- | --- |
| Frontend | React 19, Vite 7, React Router 7, Tailwind CSS 4, Axios, React Context API, React Toastify, React Icons |
| Backend | Node.js, Express 5, JWT, bcryptjs, Multer, cookie-parser, CORS, dotenv |
| Database | MongoDB with Mongoose 9 |
| Media storage | Cloudinary |
| Hosting | Render |

## Project Structure

```
StayHub/
├── Client/                      # React + Vite frontend
│   └── src/
│       ├── Component/
│       │   ├── auth/            # Login, Signup
│       │   ├── context/         # Auth, User, Listing, Booking contexts
│       │   ├── pages/           # Listing flow, ViewCard, MyListing, MyBooking, ManageBookings, Booking
│       │   ├── shared/          # Navbar, Card
│       │   ├── Home.jsx
│       │   └── ProtectedRoute.jsx
│       ├── App.jsx              # Route definitions
│       └── main.jsx
└── Server/                      # Express + MongoDB backend
    ├── config/                  # db, token, cloudinary
    ├── Controller/              # auth, user, listing, booking logic
    ├── middlewares/             # isAuth (JWT), multer (uploads)
    ├── Models/                  # user, listing, booking schemas
    ├── routes/                  # API route definitions
    └── index.js                 # Server entry point
```

## Data Models

- **User:** name, email, hashed password, references to the user's listings and bookings.
- **Listing:** title, description, host, three image URLs, rent, city, landmark, category, rating (0-5).
- **Booking:** host, guest, listing, check-in and check-out dates, total rent, status.

## API Endpoints

Routes marked "Auth" require a valid login cookie.

| Method | Endpoint | Auth | Purpose |
| --- | --- | --- | --- |
| POST | `/api/auth/signup` | No | Create an account |
| POST | `/api/auth/login` | No | Log in |
| POST | `/api/auth/logout` | No | Log out |
| GET | `/api/user/currentuser` | Yes | Get the logged-in user |
| GET | `/api/listing/get` | No | Get all listings |
| GET | `/api/listing/search?query=` | No | Search by title, city or landmark |
| GET | `/api/listing/findlistingbyid/:id` | Yes | Get one listing |
| POST | `/api/listing/add` | Yes | Create a listing (multipart: `image1`, `image2`, `image3`) |
| POST | `/api/listing/update/:id` | Yes | Update a listing (multipart) |
| DELETE | `/api/listing/deletelisting/:id` | Yes | Delete a listing |
| POST | `/api/listing/ratings/:id` | Yes | Rate a listing |
| POST | `/api/booking/create/:id` | Yes | Book a listing |
| DELETE | `/api/booking/cancel/:id` | Yes | Cancel a booking |
| GET | `/api/booking/getBooking` | Yes | Get bookings made on the host's listings |

## Getting Started

### Prerequisites

- Node.js 20.19 or later (required by Vite 7)
- A MongoDB database (local or MongoDB Atlas)
- A Cloudinary account for image uploads

### 1. Clone the repository

```bash
git clone https://github.com/amanpatel-200/StayHub.git
cd StayHub
```

### 2. Set up the server

```bash
cd Server
npm install
```

Create `Server/.env`:

```env
MONGODB_URL=your_mongodb_connection_string
SECRET_KEY=your_jwt_secret
CLOUDINARY_CLOUDNAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRETKEY=your_cloudinary_api_secret
PORT=4000
```

Start the server:

```bash
npm run dev
```

### 3. Set up the client

```bash
cd ../Client
npm install
npm run dev
```

The client runs at `http://localhost:5173` by default.

### 4. Point the app at your local server

The deployed URLs are currently written directly in the code, so update them for local development:

- `Client/src/Component/context/AuthContext.jsx`: set `serverUrl` to `http://localhost:4000`.
- `Server/index.js`: set the CORS `origin` to `http://localhost:5173`.

The login cookie is set with `secure: true` and `sameSite: "none"` for the deployed HTTPS setup. If login does not persist locally, adjust these options in `Server/Controller/auth.controller.js` for development.

## Scripts

| Location | Command | Description |
| --- | --- | --- |
| Client | `npm run dev` | Start the Vite dev server |
| Client | `npm run build` | Create a production build |
| Client | `npm run lint` | Run ESLint |
| Server | `npm run dev` | Start the API with nodemon |

## Roadmap

- Move the API URL and CORS origin into environment variables.
- Add ownership checks so only a listing's host can update or delete it, and only the guest can cancel their booking.
- Store ratings per user and show an average rating.
- Add input validation, automated tests and API documentation.
- Add a payment step for bookings.

## Author

**Aman Patel**
- GitHub: [amanpatel-200](https://github.com/amanpatel-200)
- LinkedIn: [aman0685](https://linkedin.com/in/aman0685)
