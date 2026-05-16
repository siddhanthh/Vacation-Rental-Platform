# Vacation Rental Platform

A full-stack web application that allows users to create, view, edit, and delete vacation rental listings. It features user authentication, image uploads, interactive maps, and a review system.

## Features

*   **Authentication & Authorization:** Secure login/register using Passport.js with session-based authentication. Users can only edit or delete their own listings and reviews.
*   **Listings Management (CRUD):** Users can create new vacation rental listings, upload property images, edit details (price, description, location), and delete their listings.
*   **Interactive Maps:** Integrates with Mapbox GL JS to display the exact location of listings on an interactive map. Geocoding automatically converts textual locations into coordinates.
*   **Image Uploads:** Seamlessly handles image uploads and storage using Cloudinary.
*   **Reviews & Ratings:** Logged-in users can leave 1-5 star ratings and written reviews on properties.

## Tech Stack & Architecture

*   **Backend Framework:** Node.js & Express.js. Chosen for their non-blocking architecture, robust ecosystem, and ability to easily build RESTful APIs.
*   **Database:** MongoDB & Mongoose. MongoDB, a NoSQL database, was chosen due to its flexible document model which perfectly suits the diverse nature of listing data and hierarchical relationships (Listings containing Reviews). Mongoose provides straightforward schema validation.
*   **Frontend Engine:** EJS (Embedded JavaScript) & Bootstrap 5. EJS allows for dynamic HTML generation server-side without the overhead of a full SPA framework (like React), making it highly suitable for MVC architectures. Bootstrap ensures a clean, responsive layout quickly.
*   **Authentication:** Passport.js. Utilizes `passport-local` and `passport-local-mongoose` for secure, session-based password hashing and user management.
*   **Storage & Cloud:** Cloudinary for robust, scalable image hosting. Multer is used as middleware for handling `multipart/form-data`.
*   **Mapping:** Mapbox API. Mapbox provides excellent geocoding services and beautiful, highly customizable frontend map rendering.

## Setup Instructions

### 1. External Service Setup

To run this application fully, you need accounts for MongoDB Atlas, Cloudinary, and Mapbox.

**MongoDB Atlas (Database):**
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and create a free account.
2. Build a new Cluster (the free tier is sufficient).
3. Under "Database Access", create a user and password.
4. Under "Network Access", allow access from anywhere (`0.0.0.0/0`).
5. Click "Connect" on your cluster, choose "Connect your application", and copy the connection string. Replace `<password>` with your database user's password.

**Cloudinary (Image Uploads):**
1. Create a free account at [Cloudinary](https://cloudinary.com/).
2. Go to your Dashboard and locate your "Cloud Name", "API Key", and "API Secret".

**Mapbox (Maps & Geocoding):**
1. Create a free account at [Mapbox](https://www.mapbox.com/).
2. Go to your account dashboard to find your "Default public token".

### 2. Local Installation

1. Clone the repository and navigate into the project directory.
2. Install dependencies:
   ```cmd
   npm install
   ```
3. Create a `.env` file in the root directory based on the `.env.example` template:
   ```env
   MONGO_URI=your_mongodb_atlas_connection_string
   CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
   CLOUDINARY_KEY=your_cloudinary_api_key
   CLOUDINARY_SECRET=your_cloudinary_api_secret
   MAPBOX_TOKEN=your_mapbox_public_token
   SECRET=your_custom_session_secret
   ```
   *(Note: The app will fail gracefully for image uploads/maps if Cloudinary or Mapbox credentials are not provided, but they are required for full functionality).*

### 3. Running the Application (Windows)

1. Seed the database with sample listings:
   ```cmd
   node seed/index.js
   ```
2. Start the application:
   ```cmd
   node app.js
   ```
3. Open your browser and navigate to: `http://localhost:3000`

## Limitations & Future Improvements

*   **Search and Filtering:** Implement a robust search bar to filter listings by location or price range.
*   **Booking System:** Add date pickers and payment integration (e.g., Stripe) to allow actual booking of properties.
*   **Pagination:** Currently, all listings are loaded on the index page. Pagination or infinite scroll should be added for performance as the database grows.
*   **Frontend Framework Integration:** Refactor the frontend using React or Vue to provide a smoother, SPA-like user experience.
