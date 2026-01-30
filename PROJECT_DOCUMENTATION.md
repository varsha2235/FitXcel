# FitXcel - Complete Technical Documentation

## Table of Contents
1. [Setup & Installation](#setup--installation)
2. [Project Architecture](#project-architecture)
3. [Features Details](#features-details)
4. [API Reference](#api-reference)
5. [Database Schema](#database-schema)
6. [Authentication System](#authentication-system)
7. [Frontend Implementation](#frontend-implementation)
8. [Backend Implementation](#backend-implementation)
9. [Testing Guide](#testing-guide)
10. [Troubleshooting](#troubleshooting)

---

## Setup & Installation

### Prerequisites
- Node.js v14 or higher
- MongoDB Atlas account (free tier available)
- HuggingFace API key (optional, mocks used if not provided)
- YouTube Data API key (optional, for video search)
- Git

### Backend Setup

1. **Clone and navigate to server directory**
   ```bash
   cd "d:\New folder\server"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create .env file** with the following variables:
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/fitxcel
   PORT=5000
   JWT_SECRET=your-super-secret-jwt-key
   HUGGINGFACE_API_KEY=hf_xxxxxxxxxxxx (optional)
   YOUTUBE_API_KEY=AIzaSyxxxxxxx (optional)
   NODE_ENV=development
   ```

4. **Start the backend server**
   ```bash
   npm start
   ```
   Expected output: `Server running on port 5000`

### Frontend Setup

1. **In a new terminal, navigate to client directory**
   ```bash
   cd "d:\New folder\client"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create .env file**
   ```env
   REACT_APP_API_URL=http://localhost:5000/api
   ```

4. **Start the frontend development server**
   ```bash
   npm start
   ```
   App opens automatically at `http://localhost:3000`

### Quick Start Script

Windows PowerShell:
```bash
# Run from root directory
./start-dev-servers.ps1
```

Or manually in separate terminals:
```bash
# Terminal 1: Backend
cd server && npm start

# Terminal 2: Frontend
cd client && npm start
```

---

## Project Architecture

### System Components

```
┌─────────────────────────────────────────────────────────────┐
│                   FitXcel Application                        │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────────────────────┐    ┌──────────────────────┐   │
│  │  Frontend (React)        │    │  Backend (Express)   │   │
│  │  Port: 3000              │    │  Port: 5000          │   │
│  │                          │    │                      │   │
│  │  • Pages (7)             │    │  • Controllers       │   │
│  │  • Components (5+)       │    │  • Models (2)        │   │
│  │  • Styles (Tailwind)     │    │  • Routes (5)        │   │
│  │  • API Client (Axios)    │    │  • Middleware (3)    │   │
│  │  • Auth Context          │    │  • Error Handlers    │   │
│  │  • State Management      │    │  • Validation        │   │
│  │                          │    │                      │   │
│  └──────────┬───────────────┘    └────────┬─────────────┘   │
│             │                             │                  │
│             │         HTTP/JSON           │                  │
│             └─────────────────────────────┘                  │
│                                                               │
│                      ┌──────────────────┐                    │
│                      │ MongoDB Atlas    │                    │
│                      │ Database         │                    │
│                      │ (Cloud)          │                    │
│                      └──────────────────┘                    │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

### Data Flow Architecture

**User Authentication Flow:**
1. User submits credentials (signup/login)
2. Backend validates and processes
3. JWT token generated and returned
4. Frontend stores token in localStorage
5. AuthContext validates token on app load
6. Protected routes check authentication

**Feature Request Flow:**
1. User interacts with UI (Frontend)
2. Frontend validates input
3. API request sent with JWT token (if protected)
4. Backend middleware verifies token
5. Controller processes business logic
6. Database operation executed (if needed)
7. Response sent back to frontend
8. Frontend updates UI with result

---

## Features Details

### 1. User Authentication

**Sign Up Flow:**
- Email format validation
- Password minimum 6 characters
- Duplicate email check
- Password hashing with bcrypt (10 rounds)
- User record created in MongoDB
- JWT token generated with 7-day expiration
- User redirected to assessment or dashboard

**Login Flow:**
- Email and password validation
- Password compared with stored hash
- JWT token generated on successful match
- Token stored in localStorage
- User data stored in localStorage
- AuthContext updated with user info
- Role-based redirect (admin → admin dashboard, user → dashboard)

**Test Accounts:**
```
Email: admin123@gmail.com
Password: admin@123
Role: admin

Email: any@email.com
Password: anypassword
Role: user
```

### 2. User Profile Management

**Features:**
- View comprehensive user profile
- Edit profile fields (name, age, gender, height, weight, fitness goal)
- View subscription plan and dates
- Display current streak
- Avatar with initials fallback
- Role badge (Admin/User)
- Form validation and error handling
- Loading states during save
- Responsive design with dark mode

**Profile Fields:**
- Name: Full name of user
- Age: Years old
- Gender: Male/Female/Other
- Height: Centimeters
- Weight: Kilograms
- Fitness Goal: Lose/Gain/Maintain
- Subscription Plan: Free/Basic/Premium
- Current Streak: Days of consecutive activity

**API Endpoints:**
- `GET /api/user/me` - Fetch user profile
- `PUT /api/user/me` - Update user profile

### 3. Exercise Library with Advanced Search

**Search Capabilities:**
- Real-time search by exercise name
- Search by target body part
- Search by description/instructions
- Search results update instantly as you type

**Filter Categories:**
1. **Type**: Strength, Cardio, Core, Yoga, All
2. **Body Part**: Chest, Legs, Back, Arms, Core, Full Body, All
3. **Difficulty**: Beginner, Intermediate, Advanced, All
4. **Equipment**: No Equipment, With Equipment, All
5. **Favorites**: Like Videos only toggle

**Multiple Filter Logic:**
- All filters work together (AND logic)
- Results must match ALL selected filters
- Filter state preserved while typing
- Real-time result count

**Exercise Card Display:**
- Exercise name and description
- Body part and difficulty badges
- Equipment requirements
- Prep time and calorie info
- Like/unlike heart icon
- Visual hover effects

### 4. Like/Favorite Videos System

**Features:**
- Click heart icon to toggle like status
- Like count displayed on card
- Liked videos persisted to database in user profile
- "Liked Videos" filter to show only favorites
- Like count tracked in dashboard stats
- Real-time updates across pages

**Implementation:**
- Frontend stores liked state in local component state
- Backend stores likedVideos array in User model
- API endpoint: `POST /api/user/like` - toggles like
- API endpoint: `GET /api/user/liked-videos` - retrieves list

### 5. Diet Plan & Nutrition

**Sections:**

#### YouTube Search Integration
- Search bar for healthy recipe videos
- Inputs linked to YouTube search with new tab open
- Modern styling with gradient background
- Placeholder text guidance

#### Healthy Recipes (35 Total)
- **Recipes by Category:**
  - Vegetarian: 10 recipes
  - Non-Vegetarian: 10 recipes
  - Vegan: 10 recipes
  - Healthy: 5 recipes

- **Recipe Information:**
  - Recipe name and description
  - Preparation time
  - Servings count
  - Calorie information
  - Type badge (Veg/Non-Veg/Vegan/Healthy)
  - High-quality recipe image

- **Recipe Filters:**
  - All (show all recipes)
  - Veg (vegetarian only)
  - Non-Veg (meat-based)
  - Vegan (plant-based, no animal products)
  - Healthy (low-calorie, nutritious)
  - Combined with search functionality

- **Search Functionality:**
  - Real-time search by recipe name
  - Search by description/ingredients
  - Works alongside category filters
  - "No recipes found" message when no matches

- **View Recipe:**
  - Click "View Recipe Video" button
  - Opens modal with embedded YouTube player
  - Full video controls available
  - Recipe title and description displayed
  - Close with X button or click outside

#### Daily Meal Plan
- Breakfast section with example meals and calories
- Lunch section with balanced nutrition
- Dinner section with protein focus
- Snacks section for in-between meals
- Total daily calorie calculation
- Gradient styling for visual appeal

#### Nutrition Panel
- 6 Key nutrients tracked:
  1. Proteins (Target: 50-60g)
  2. Carbohydrates (Target: 225-325g)
  3. Fats (Target: 44-78g)
  4. Fiber (Target: 25-30g)
  5. Calories (Target: 2000-2500)
  6. Hydration (Target: 8 cups)

- Progress bars showing consumption vs target
- Percentage indicators
- Color coding (green for on-target, yellow for warning, red for exceeding)

- 6 Nutrition Tips:
  - Variety of vegetables (🥗)
  - Stay hydrated (💧)
  - Lean proteins (🍗)
  - Portion control (⚖️)
  - Frequent small meals (🕐)
  - Track portions (📊)

### 6. Dashboard & Progress Tracking

**User Dashboard Features:**
- Personalized greeting: "Welcome back, [User Name]!"
- 12 rotating motivational quotes
- Quick stats cards:
  - Total Workouts completed
  - Liked Videos count
  - Messages Sent count
  - Current Streak days
- Quick navigation cards:
  - Exercises (→ /exercises)
  - Diet Plan (→ /diet)
  - Profile (→ /profile)
  - Contact (→ /contact)

**Statistics Displayed:**
- Real-time updates from user profile
- Color-coded cards with gradients
- Hover effects and animations
- Responsive grid layout

### 7. Contact Message System

**Public Contact Form:**
- No authentication required
- Fields: Name, Email, Subject, Message
- Form validation (all fields required)
- Submit button with loading state
- Success message: "Message sent successfully!"
- Automatic form reset after submission
- Error handling with user-friendly messages

**Message Storage:**
- Messages stored in MongoDB (ContactMessage collection)
- Default status: 'unread'
- Auto-timestamp on creation
- Tracked to user's contactMessages counter (if authenticated)

**Admin Dashboard - Contacts Tab:**
- View all contact messages
- Status color coding:
  - Orange badge = Unread
  - Blue badge = Read
  - Green badge = Resolved
- Click message to see full details
- Action buttons:
  - Mark as Read/Unread toggle
  - Resolve button (mark as completed)
  - Delete button (remove message)
- Real-time updates after actions
- Stats refresh with unread count

### 8. Admin Dashboard

**Access Control:**
- Only users with `role: 'admin'` can access
- Redirects unauthorized users to /dashboard
- Login with admin test account to access

**Tab 1: Overview**
- Dashboard statistics:
  - Total Users count
  - Regular Users count (non-admin)
  - Admin Users count
  - Total Contact Messages
  - Unread Messages count
- Stat cards with color-coded badges
- Quick snapshot of system health

**Tab 2: Users Management**
- Table of all registered users
- Columns: Name, Email, Role, Streak, Join Date
- Delete button for each user
- Confirmation dialog before deletion
- Real-time table updates

**Tab 3: Contact Messages**
- Split-view layout
- Left: Message list with preview
- Right: Full message details on selection
- Features:
  - Mark as Read/Unread toggle
  - Resolve button
  - Delete button
  - Message content displayed in full
  - Sender information and timestamp
- Status badges for quick identification

---

## API Reference

### Base URL
Development: `http://localhost:5000/api`
Production: `https://your-deployed-backend.com/api`

### Authentication Endpoints

#### POST /auth/signup
Create a new user account.

**Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (201):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "assessmentCompleted": false
  }
}
```

**Errors:**
- 400: Email already registered / Validation failed
- 500: Server error

#### POST /auth/login
Authenticate user and receive JWT token.

**Request:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

**Errors:**
- 400: Invalid email or password
- 503: MongoDB not ready yet
- 500: Server error

### User Endpoints (Requires Authentication)

#### GET /user/me
Get logged-in user's profile.

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200):**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "John Doe",
  "email": "john@example.com",
  "age": 28,
  "gender": "Male",
  "height": 180,
  "weight": 75,
  "fitnessGoal": "Lose",
  "subscriptionPlan": "Basic",
  "subscriptionStart": "2024-01-01T00:00:00.000Z",
  "subscriptionEnd": "2025-01-01T00:00:00.000Z",
  "currentStreak": 7,
  "likedVideos": ["ex1", "ex2"],
  "contactMessages": 2
}
```

#### PUT /user/me
Update user's profile.

**Headers:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Request:**
```json
{
  "name": "John Smith",
  "age": 29,
  "gender": "Male",
  "height": 182,
  "weight": 74,
  "fitnessGoal": "Maintain"
}
```

**Response (200):**
```json
{
  "message": "Profile updated successfully",
  "user": { /* updated user object */ }
}
```

#### GET /user/stats
Get user statistics.

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200):**
```json
{
  "totalWorkouts": 15,
  "likedVideos": 7,
  "messagesSent": 2,
  "currentStreak": 7
}
```

#### POST /user/like
Toggle like/favorite on an exercise video.

**Headers:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Request:**
```json
{
  "videoId": "squat-exercise-01"
}
```

**Response (200):**
```json
{
  "message": "Video liked/unliked successfully",
  "liked": true,
  "likedVideos": ["squat-exercise-01", "pushup-01"]
}
```

#### GET /user/liked-videos
Get list of all liked videos.

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200):**
```json
{
  "likedVideos": ["squat-exercise-01", "pushup-01", "plank-01"]
}
```

### Contact Endpoints

#### POST /contact
Submit a contact message (public, no auth required).

**Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Feature Request",
  "message": "I would like to request a feature for nutrition tracking."
}
```

**Response (201):**
```json
{
  "message": "Message sent successfully"
}
```

**Errors:**
- 400: Validation failed (missing fields)
- 500: Server error

### Admin Endpoints (Requires Admin Role)

#### GET /admin/stats
Get dashboard statistics.

**Headers:**
```
Authorization: Bearer {admin_token}
```

**Response (200):**
```json
{
  "totalUsers": 25,
  "regularUsers": 23,
  "adminUsers": 2,
  "totalMessages": 18,
  "unreadMessages": 3
}
```

#### GET /admin/users
Get all registered users.

**Headers:**
```
Authorization: Bearer {admin_token}
```

**Response (200):**
```json
{
  "users": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user",
      "currentStreak": 7,
      "createdAt": "2024-01-15T10:30:00.000Z"
    },
    /* more users */
  ]
}
```

#### DELETE /admin/users/:id
Delete a specific user.

**Headers:**
```
Authorization: Bearer {admin_token}
```

**Response (200):**
```json
{
  "message": "User deleted successfully"
}
```

#### GET /admin/contacts
Get all contact messages.

**Headers:**
```
Authorization: Bearer {admin_token}
```

**Response (200):**
```json
{
  "messages": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "name": "John Doe",
      "email": "john@example.com",
      "subject": "Feature Request",
      "message": "I would like to request a feature...",
      "status": "unread",
      "createdAt": "2024-01-20T14:22:00.000Z"
    },
    /* more messages */
  ]
}
```

#### PATCH /admin/contacts/:id
Update message status.

**Headers:**
```
Authorization: Bearer {admin_token}
Content-Type: application/json
```

**Request:**
```json
{
  "status": "read"
}
```

**Response (200):**
```json
{
  "message": "Status updated successfully",
  "updatedMessage": { /* updated message object */ }
}
```

#### DELETE /admin/contacts/:id
Delete a contact message.

**Headers:**
```
Authorization: Bearer {admin_token}
```

**Response (200):**
```json
{
  "message": "Message deleted successfully"
}
```

---

## Database Schema

### User Collection

```javascript
{
  _id: ObjectId,
  name: String,                                    // Required
  email: String,                                   // Required, unique
  password: String,                                // Required, bcrypt hashed
  role: String,                                    // enum: ['user', 'admin']
  assessmentCompleted: Boolean,                    // default: false
  age: Number,
  gender: String,                                  // enum: ['Male', 'Female', 'Other']
  height: Number,                                  // in cm
  weight: Number,                                  // in kg
  fitnessGoal: String,                             // enum: ['Lose', 'Gain', 'Maintain']
  subscriptionPlan: String,                        // enum: ['Free', 'Basic', 'Premium']
  subscriptionStart: Date,
  subscriptionEnd: Date,
  likedVideos: [String],                           // Array of exercise IDs
  contactMessages: Number,                         // Message counter
  currentStreak: Number,                           // Days
  createdAt: Date,                                 // auto-timestamped
  updatedAt: Date                                  // auto-timestamped
}
```

### ContactMessage Collection

```javascript
{
  _id: ObjectId,
  name: String,                                    // Required
  email: String,                                   // Required
  subject: String,                                 // Required
  message: String,                                 // Required
  status: String,                                  // enum: ['unread', 'read', 'resolved']
  createdAt: Date,                                 // auto-timestamped
  updatedAt: Date                                  // auto-timestamped
}
```

### Indexes
- User: Unique index on email
- ContactMessage: Composite index on (status, createdAt)

---

## Authentication System

### JWT Token Structure

**Header:**
```json
{
  "alg": "HS256",
  "typ": "JWT"
}
```

**Payload:**
```json
{
  "id": "507f1f77bcf86cd799439011",
  "email": "john@example.com",
  "role": "user",
  "iat": 1705416600,
  "exp": 1706021400
}
```

**Signature:**
```
HMACSHA256(base64UrlEncode(header) + "." + base64UrlEncode(payload), secret)
```

### Token Validation

**Frontend:**
1. Token stored in localStorage on login
2. AuthContext reads token on app load
3. Token decoded to verify expiration
4. All API requests include token in Authorization header
5. Expired tokens trigger logout

**Backend:**
1. Middleware extracts token from Authorization header
2. Token signature verified with JWT_SECRET
3. Token expiration checked
4. Payload decoded to extract user info
5. User ID added to request object for controllers

### Error Responses

**401 Unauthorized:**
```json
{
  "error": "No token provided"
}
```

```json
{
  "error": "Invalid or expired token"
}
```

**403 Forbidden:**
```json
{
  "error": "Admin access required"
}
```

---

## Frontend Implementation

### Folder Structure
```
client/src/
├── components/
│   ├── Header.js                    # Navigation bar
│   ├── Footer.js
│   ├── AuthContext.js               # Auth state management
│   ├── ProtectedRoute.js            # Route wrapper for auth check
│   └── [other components]
├── pages/
│   ├── Home.js                      # Landing page
│   ├── About.js
│   ├── Contact.js                   # Public contact form
│   ├── Login.js
│   ├── Signup.js
│   ├── Assessment.js
│   ├── Dashboard.js                 # User dashboard
│   ├── UserProfile.js               # Profile management
│   ├── ExerciseLibrary.js           # Exercises with filters
│   ├── DietPlan.js                  # Recipes and nutrition
│   ├── AdminDashboard.js            # Admin panel
│   └── NotFound.js
├── styles/
│   ├── index.css
│   ├── Dashboard.css
│   ├── UserProfile.css
│   └── [other styles]
├── utils/
│   ├── api.js                       # Axios client configuration
│   ├── mocks.js                     # Mock data (exercises, recipes)
│   ├── localStorage.js              # Token/user storage utils
│   └── validators.js                # Form validation utilities
├── App.js                           # Main routing
└── index.js
```

### Key Components

#### AuthContext.js
- Manages global authentication state
- Validates JWT token on app load
- Provides login/logout/signup methods
- Wraps entire app for state access

**Usage:**
```javascript
const { user, token, login, logout, isLoading } = useContext(AuthContext);
```

#### ProtectedRoute.js
- Wrapper for routes requiring authentication
- Checks token validity before rendering
- Redirects to login if not authenticated
- Shows loading spinner while validating

**Usage:**
```jsx
<ProtectedRoute path="/dashboard" component={Dashboard} />
```

#### api.js
- Configured Axios instance
- Sets baseURL to backend API
- Adds Authorization header with token
- Includes error interceptors
- Handles network errors gracefully

**Usage:**
```javascript
api.get('/user/me')
api.post('/contact', { name, email, subject, message })
api.put('/user/me', { age, weight, ... })
```

### Pages

#### Home.js
- Landing page with app overview
- Features showcase
- Call-to-action buttons
- Responsive design

#### Login.js
- Email and password input fields
- Form validation
- Error message display
- Success handling and redirect
- Network error detection with helpful messages

#### Signup.js
- Name, email, password input fields
- Password confirmation field
- Form validation
- Error handling
- Duplicate email checking
- Redirect to assessment on success

#### Dashboard.js
- Personalized greeting with user name
- 12 rotating motivational quotes
- 4 Quick Stats cards:
  - Total Workouts
  - Liked Videos count
  - Messages Sent count
  - Current Streak
- 4 Quick Navigation cards
- Responsive grid layout
- Dark mode compatible

#### UserProfile.js
- View user profile information
- Edit profile functionality
- Form validation
- Loading states during save
- Error handling
- Responsive design

#### ExerciseLibrary.js
- Search bar (name, body part, description)
- 4 filter categories (Type, Body Part, Difficulty, Equipment)
- Exercise cards grid
- Like/unlike functionality
- Liked Videos filter toggle
- Real-time filtering and search
- Exercise count display

#### DietPlan.js
- YouTube search integration
- 35 healthy recipes grid
- Recipe cards with images and metadata
- Recipe type filters (Veg/Non-Veg/Vegan/Healthy)
- Search functionality
- View Recipe modal with YouTube player
- Daily meal plan section
- Nutrition panel with progress bars
- 6 nutrition tips

#### AdminDashboard.js
- 3 tabs: Overview, Users, Contacts
- Overview: Statistics dashboard
- Users: User management table with delete
- Contacts: Message list and detail view
- Status management (read/unread/resolved)
- Real-time updates

### Styling

**Tailwind CSS Configuration:**
- Custom color palette (beige/chocolate theme)
- Responsive breakpoints: mobile, tablet, desktop
- Dark mode support with `dark:` prefix
- Custom gradient backgrounds
- Animation utilities

**Custom Styles:**
- UserProfile.css: Advanced animations and effects
- Dashboard.css: Layout and card styles
- Component-specific CSS as needed

---

## Backend Implementation

### Server Setup (server.js)

```javascript
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

const app = express();

// Load environment variables
dotenv.config();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.log('MongoDB error:', err));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/user', require('./routes/user'));
app.use('/api/contact', require('./routes/contact'));
app.use('/api/admin', require('./routes/admin'));

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
```

### Controllers

#### auth.js
- `signup`: Create new user, hash password, generate JWT
- `login`: Verify password, generate JWT
- Password validation with bcrypt
- Error handling for duplicate emails, invalid credentials

#### user.js
- `getUserProfile`: Fetch user data
- `updateUserProfile`: Update profile fields
- `getUserStats`: Calculate statistics
- `toggleLike`: Like/unlike exercise
- `getLikedVideos`: Return liked videos array
- Input validation for all endpoints

#### contactController.js
- `submitContactMessage`: Create contact message, increment user counter if authenticated
- Input validation (all fields required)
- Error handling for database operations

#### admin.js
- `getStats`: Count users, messages, unread messages
- `getAllUsers`: Fetch all users
- `deleteUser`: Delete user by ID
- `getAllContacts`: Fetch all messages
- `updateContactStatus`: Update message status
- `deleteContact`: Delete message

### Middleware

#### auth.js
- Verify JWT token in Authorization header
- Extract user info from token payload
- Add req.user object for controller access
- Return 401 if no token or invalid token
- Return 403 if admin-only route

#### admin.js
- Check if user has admin role
- Return 403 if not admin
- Used in conjunction with auth middleware

### Routes

#### routes/auth.js
```
POST /signup
POST /login
```

#### routes/user.js
```
GET /me
PUT /me
GET /stats
POST /like
GET /liked-videos
```

#### routes/contact.js
```
POST / (public, optional auth)
```

#### routes/admin.js
```
GET /stats
GET /users
DELETE /users/:id
GET /contacts
PATCH /contacts/:id
DELETE /contacts/:id
```

### Models

#### User.js
- Schema with all user fields
- Password hashing before save (bcryptjs)
- Password comparison method for login
- Timestamps (createdAt, updatedAt)

#### ContactMessage.js
- Schema with message fields
- Default status: 'unread'
- Enum validation for status field
- Timestamps for tracking

---

## Testing Guide

### Manual Testing

#### 1. Test Signup
1. Go to `http://localhost:3000/signup`
2. Enter: Name, Email, Password (min 6 chars), Confirm Password
3. Click Sign Up
4. Verify: User created, redirected to dashboard
5. Token stored in localStorage

#### 2. Test Login
1. Go to `http://localhost:3000/login`
2. Enter existing email and password
3. Click Login
4. Verify: User logged in, redirected to dashboard

#### 3. Test User Profile
1. Log in as user
2. Click Profile in navigation
3. View profile information
4. Click Edit and modify fields
5. Click Save
6. Verify: Changes persisted

#### 4. Test Exercise Library
1. Go to Exercises page
2. Test search: Type exercise name
3. Test filter: Select Type, Body Part, Difficulty
4. Test like: Click heart icon on exercise
5. Verify: Like count increments, appears in Liked Videos filter

#### 5. Test Diet Plan
1. Go to Diet Plan page
2. Test YouTube search: Enter food, click Search on YouTube
3. Test recipe filters: Select Veg, Non-Veg, Vegan, Healthy
4. Test recipe search: Type recipe name
5. Test View Recipe: Click button, verify modal opens with YouTube player
6. Verify: Nutrition panel shows correct data

#### 6. Test Contact Form
1. Go to Contact page (no login required)
2. Fill form: Name, Email, Subject, Message
3. Click Send Message
4. Verify: Success message displayed, form cleared

#### 7. Test Admin Dashboard
1. Log in as admin: admin123@gmail.com / admin@123
2. Click Admin Panel
3. View Overview tab: Verify stat counts
4. View Users tab: See all users, test delete
5. View Contacts tab: See messages, test status changes
6. Verify: Actions update database

### Automated Testing

**Test files provided:**
```bash
# Run these from project root
node test-auth-complete.js      # Tests auth endpoints
node test-contact-system.js     # Tests contact system
node test-youtube-api.js        # Tests YouTube integration
```

### Common Issues & Solutions

#### "Cannot connect to server"
**Problem:** Backend not running
**Solution:** 
1. Open terminal
2. Navigate to `d:\New folder\server`
3. Run: `npm start`
4. Wait for "Server running on port 5000"

#### "MongoDB connection failed"
**Problem:** MongoDB URI incorrect or network down
**Solution:**
1. Verify MongoDB Atlas cluster is running
2. Check connection string in `.env`
3. Verify IP whitelist in MongoDB Atlas
4. Test connection: `node -e "require('mongoose').connect(process.env.MONGODB_URI).then(() => console.log('OK'))"`

#### "Token expired"
**Problem:** JWT token is older than 7 days
**Solution:** 
1. Log out
2. Log back in to get new token

#### "CORS error"
**Problem:** Frontend and backend ports don't match
**Solution:**
1. Verify backend running on port 5000
2. Verify frontend configured with correct API URL
3. Check `REACT_APP_API_URL` in frontend `.env`

---

## Troubleshooting

### Frontend Issues

**App shows blank page:**
- Open browser console (F12) for errors
- Check if backend is running on port 5000
- Verify REACT_APP_API_URL is correct
- Clear localStorage: `localStorage.clear()`

**Login/Signup not working:**
- Check backend logs for error messages
- Verify MongoDB connection
- Test endpoint directly: `curl http://localhost:5000/api/auth/signup`

**Exercises/Diet not loading:**
- Verify mock data is loaded
- Check browser console for fetch errors
- Ensure api.js is properly configured

### Backend Issues

**Server won't start:**
```bash
# Check if port 5000 is in use
netstat -ano | findstr :5000

# Kill process using port 5000
taskkill /PID {PID} /F

# Or use different port
set PORT=5001
npm start
```

**MongoDB connection timeout:**
```bash
# Verify MongoDB URI
echo %MONGODB_URI%

# Test connection directly
mongo "mongodb+srv://..."
```

**API returns 500 errors:**
1. Check server logs in terminal
2. Verify .env file is loaded: `console.log(process.env.MONGODB_URI)`
3. Restart server: `npm start`

### Database Issues

**Cannot query MongoDB:**
1. Check Atlas cluster is running
2. Verify credentials in connection string
3. Check IP whitelist includes your IP
4. Test with MongoDB Compass: 
   - Copy connection string
   - Use "Connect with" MongoDB Compass

**Data not persisting:**
1. Verify MongoDB is connected (check server logs)
2. Check Model.save() is being called
3. Verify database/collection names are correct

### Performance Issues

**App is slow:**
- Check if mock data arrays are too large
- Verify filters are running client-side
- Check browser DevTools Performance tab
- Monitor network requests in DevTools

**API requests timeout:**
- Increase timeout: `axios.defaults.timeout = 30000`
- Check backend processing time
- Verify MongoDB queries are indexed
- Check network connectivity

---

## Development Notes & TODO

### Completed Features
- ✅ User authentication (signup/login)
- ✅ User profiles with editing
- ✅ Exercise library with advanced search
- ✅ Like/favorite system
- ✅ Diet plans and recipes
- ✅ Admin dashboard with message management
- ✅ Contact form
- ✅ Dark mode support
- ✅ Responsive mobile design

### Future Enhancements
- Workout tracking with date logging
- Advanced nutrition calculations
- Photo gallery for user progress
- Social sharing features
- Push notifications
- Mobile app (React Native)
- Wearable device integration
- Real-time workout coaching videos
- Meal planning algorithm
- Integration with fitness trackers

### Known Limitations
- Mock exercise/recipe data (stored in frontend)
- No real-time chat implementation
- Limited file storage (5MB avatar)
- YouTube videos require API key
- No email notifications
- No payment processing integration

### Security Recommendations
- Always use HTTPS in production
- Implement rate limiting on auth endpoints
- Add CSRF protection
- Implement refresh tokens (optional)
- Regular password complexity requirements
- Implement 2-factor authentication
- Regular security audits
- Input sanitization for HTML injection

---

This documentation provides comprehensive guidance for development, deployment, and maintenance of the FitXcel application.
