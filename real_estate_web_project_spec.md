# Real Estate Web Platform (MagicBricks / 99acres Inspired)

## 1. Project Overview
A full‑stack real estate web platform that allows users to discover, explore, and purchase properties digitally. The system supports property listings, advanced search, satellite‑based land selection, RERA compliance verification, and immersive viewing features such as 360° property tours.

The goal is to replicate the functionality of modern real estate marketplaces while introducing innovative spatial exploration features similar to map‑based games.

---

# 2. Core Objectives

• Build a dynamic real estate marketplace
• Implement modern web technologies (React + Node.js)
• Provide advanced property discovery using map interaction
• Integrate government compliance checks (RERA verification)
• Enable immersive viewing using 360° property visualization
• Provide a scalable architecture suitable for production

---

# 3. Key Features

## 3.1 Property Listing

Users can:

• Browse properties
• Search using filters
• View property details
• Save properties to wishlist

Property owners can:

• Add property
• Upload images
• Edit listings
• Manage property dashboard

---

# 4. Advanced Features

## 4.1 RERA Act Verification

RERA (Real Estate Regulatory Authority) ensures legal compliance of property listings.

Implementation:

1. Seller submits RERA registration number
2. Backend validates number through RERA database/API
3. System marks property as "Verified"

Fields stored:

RERA_ID
PROJECT_NAME
BUILDER_NAME
STATE
REGISTRATION_STATUS

Benefits:

• Prevents fraud listings
• Ensures legal authenticity
• Builds buyer trust

---

## 4.2 Satellite Land Selection (Map Based Buying)

Users can explore land parcels directly on a map.

Concept:

The interface works similar to strategy games where users zoom into the map and select land parcels.

Technology:

• Google Maps Satellite API
• Mapbox GL JS

Features:

• Satellite view
• Plot boundary overlay
• Clickable land parcels
• Property metadata popup

Example Flow:

User → Opens Map

Zoom → Satellite imagery loads

Click Plot → Property details appear

Buy / Contact Owner

---

## 4.3 360° Property View

Users can explore properties virtually.

Technologies:

• Three.js
• WebGL
• Panorama viewers

Features:

• Walk through property rooms
• Rotate camera view
• Full immersive experience

Example Data Structure:

property_360

property_id
panorama_images
room_coordinates
camera_positions

---

# 5. System Architecture

## High Level Architecture

User Browser

↓

Frontend (ReactJS)

↓

API Layer (Node.js + Express)

↓

Backend Services

Authentication Service
Property Service
Search Service
Map Service
Verification Service

↓

Database Layer

User Database
Property Database
Location Index
Image Storage

↓

External APIs

Google Maps
Cloudinary
RERA Verification

---

# 6. Data Pipeline

## Property Listing Pipeline

Seller → Upload Property

Frontend Form

↓

API Request

↓

Backend Validation

↓

RERA Verification

↓

Database Storage

↓

Property visible on marketplace

---

## Property Search Pipeline

User Search Query

↓

Frontend Filters

↓

API Request

↓

Database Query

↓

Results Rendered

---

# 7. Frontend Architecture

Framework: ReactJS

Folder Structure

frontend

src

components
Navbar
PropertyCard
SearchBar
MapViewer
PropertyGallery

pages
Home
PropertyDetails
AddProperty
Dashboard
MapExplorer

services
api.js

styles
css files

App.js

---

# 8. Backend Architecture

Technology Stack

Node.js
Express.js
MongoDB

Backend Structure

backend

controllers
authController
propertyController
mapController
verificationController

routes
authRoutes
propertyRoutes
mapRoutes

models
userModel
propertyModel
reraModel

middleware
authMiddleware

server.js

---

# 9. Database Design

## Users

user_id
name
email
password
phone
role

## Properties

property_id
title
price
location
city
type
bedrooms
bathrooms
area
owner_id
rera_id
verified

## Images

image_id
property_id
image_url

## Map Parcels

parcel_id
coordinates
area
owner_id
availability

## Contact Requests

contact_id
user_id
property_id
message

---

# 10. API Endpoints

Authentication

POST /login
POST /register

Properties

GET /properties
GET /property/:id
POST /add-property
PUT /update-property
DELETE /delete-property

Map

GET /map/parcels
GET /parcel/:id

Verification

POST /verify-rera

---

# 11. Technology Stack

Frontend

React
HTML
CSS
JavaScript
Axios
React Router

Backend

Node.js
Express
JWT Authentication

Database

MongoDB Atlas

Cloud

Cloudinary (images)
Vercel (frontend)
Render (backend)

---

# 12. Security

• JWT authentication
• Password hashing (bcrypt)
• Input validation
• API rate limiting

---

# 13. Deployment

Frontend → Vercel

Backend → Render

Database → MongoDB Atlas

Images → Cloudinary

---

# 14. Future Improvements

AI property recommendations

Price prediction models

Mortgage calculator

AR based property viewing

Blockchain based property ownership

---

# 15. Conclusion

This project demonstrates a scalable real estate marketplace combining modern web development with spatial exploration technologies. By integrating RERA verification, satellite based land interaction, and immersive property viewing, the platform provides a next generation property discovery experience.



---

# 16. Complete Project Folder Structure

Below is a recommended production-grade folder structure for the project.

```
real-estate-platform/

├── frontend/
│
│   ├── public/
│   │   ├── index.html
│   │   ├── favicon.ico
│   │   └── manifest.json
│   │
│   ├── src/
│   │
│   │   ├── assets/
│   │   │   ├── images/
│   │   │   ├── icons/
│   │   │   └── logos/
│   │   │
│   │   ├── components/
│   │   │
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── PropertyCard.jsx
│   │   │   ├── SearchBar.jsx
│   │   │   ├── FilterPanel.jsx
│   │   │   ├── MapViewer.jsx
│   │   │   ├── SatelliteMap.jsx
│   │   │   ├── ParcelSelector.jsx
│   │   │   ├── ImageGallery.jsx
│   │   │   ├── PanoramaViewer.jsx
│   │   │   └── LoadingSpinner.jsx
│   │   │
│   │   ├── pages/
│   │   │
│   │   │   ├── Home.jsx
│   │   │   ├── PropertyList.jsx
│   │   │   ├── PropertyDetails.jsx
│   │   │   ├── AddProperty.jsx
│   │   │   ├── EditProperty.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Wishlist.jsx
│   │   │   └── MapExplorer.jsx
│   │   │
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   └── PropertyContext.jsx
│   │   │
│   │   ├── hooks/
│   │   │   ├── useAuth.js
│   │   │   ├── useFetch.js
│   │   │   └── useMap.js
│   │   │
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   ├── authService.js
│   │   │   ├── propertyService.js
│   │   │   ├── mapService.js
│   │   │   └── reraService.js
│   │   │
│   │   ├── utils/
│   │   │   ├── constants.js
│   │   │   ├── validators.js
│   │   │   └── helpers.js
│   │   │
│   │   ├── styles/
│   │   │   ├── global.css
│   │   │   ├── navbar.css
│   │   │   ├── property.css
│   │   │   └── map.css
│   │   │
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── routes.jsx
│   │
│   └── package.json
│
├── backend/
│
│   ├── config/
│   │   ├── db.js
│   │   ├── cloudinary.js
│   │   └── mapConfig.js
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── propertyController.js
│   │   ├── mapController.js
│   │   ├── reraController.js
│   │   └── contactController.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── propertyRoutes.js
│   │   ├── mapRoutes.js
│   │   ├── reraRoutes.js
│   │   └── contactRoutes.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   ├── Property.js
│   │   ├── Parcel.js
│   │   ├── Image.js
│   │   ├── ReraVerification.js
│   │   └── ContactRequest.js
│   │
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   ├── errorMiddleware.js
│   │   └── validationMiddleware.js
│   │
│   ├── services/
│   │   ├── mapService.js
│   │   ├── satelliteService.js
│   │   ├── panoramaService.js
│   │   └── reraVerificationService.js
│   │
│   ├── utils/
│   │   ├── logger.js
│   │   ├── tokenGenerator.js
│   │   └── validators.js
│   │
│   ├── uploads/
│   │   └── property-images/
│   │
│   ├── server.js
│   └── package.json
│
├── database/
│   ├── schema.sql
│   └── seedData.js
│
├── docs/
│   ├── architecture-diagram.png
│   ├── er-diagram.png
│   ├── dataflow-diagram.png
│   └── api-documentation.md
│
├── scripts/
│   ├── start-dev.sh
│   └── deploy.sh
│
├── .env
├── .gitignore
├── docker-compose.yml
└── README.md
```

---

# 17. Special Feature Modules

## Satellite Land Selection Module

Files involved

Frontend

SatelliteMap.jsx
ParcelSelector.jsx
MapExplorer.jsx
mapService.js

Backend

mapController.js
Parcel.js
satelliteService.js

---

## 360° Property Viewer

Frontend

PanoramaViewer.jsx
ImageGallery.jsx

Backend

panoramaService.js

---

## RERA Verification Module

Frontend

AddProperty.jsx
reraService.js

Backend

reraController.js
ReraVerification.js
reraVerificationService.js

---

# 18. Environment Variables

Example .env

```
PORT=5000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
CLOUDINARY_API_KEY=xxxx
CLOUDINARY_SECRET=xxxx
MAP_API_KEY=xxxx
RERA_API_KEY=xxxx
```

---

# 19. Development Workflow

1. Setup backend server

```
npm install
npm run dev
```

2. Setup frontend

```
npm install
npm run dev
```

3. Connect MongoDB

4. Configure API keys

5. Start development

---

# 20. Final Deliverables

The completed project should include:

• Fully functional web application
• Source code repository
• Deployment link
• Project documentation
• Architecture diagrams
• Demo video

---
