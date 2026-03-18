# TechFest Event Registration

Welcome to the Tech Event Registration & Management System! This is a comprehensive platform for managing tech fest participants, events, QR identities, and XP tracking.

## Technologies Used
- **Backend:** Java 25, Spring Boot 3.2, MySQL, ZXing (QR code gen), Servlets
- **Frontend:** Next.js 14, React 18, Tailwind CSS, Axios, Lucide Icons

## Setup Instructions

### 1. Database Setup
1. Ensure MySQL is running on `localhost:3306`.
2. Create a database called `techevent_db`:
   ```sql
   CREATE DATABASE techevent_db;
   ```
3. Update `application.properties` (backend/src/main/resources/application.properties) with your MySQL root credentials if they are different from `root`/`root`.

### 2. Backend Setup
1. Navigate to the `backend` folder.
2. Build and run via Gradle:
   ```bash
   cd backend
   ./gradlew bootRun
   ```
   (If you don't have gradlew setup, use your global gradle command like `gradle bootRun`).
3. App will start on `http://localhost:8080`. Seed events have already been inserted.

### 3. Frontend Setup
1. Navigate to the `frontend` folder.
2. Install dependencies:
   ```bash
   cd frontend
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. App will be available at `http://localhost:3000`.

## Key Features

1. **Individual & Team Registrations:** Secure spots flexibly. Teams share XP equally!
2. **Instant QR Gen:** Every participant gets a unique QR encoding their profile token (via Servlet!).
3. **QR Scanner System:** Log participants seamlessly via `react-webcam`.
4. **Gamified Profiles:** Check your total XP, current rank, badges, and progress.
5. **Real-time Leaderboard:** Fight for the top 50 in real-time.

Enjoy building the next big TechFest!
