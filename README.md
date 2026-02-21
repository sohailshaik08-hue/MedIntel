# MedIntel - Healthcare Management System

MedIntel is a comprehensive MERN stack application designed for efficient healthcare management. It features distinct dashboards for Patients, Doctors, and Admins, integrated with AI-driven diagnosis tools and enterprise-level analytics.

## 🚀 Features

- **Multi-Role System**: Secure authentication and role-based access for Patients, Doctors, and Admins.
- **AI-Powered Diagnostics**: 
  - Smart symptom analysis using Google Gemini.
  - AI Patient Risk Prediction (Heart, Diabetes, Hospitalization).
  - Context-aware Smart Medical Assistant for doctors.
- **Doctor Dashboard**: 
  - Manage appointments and patient history.
  - **Voice-to-Text Prescription**: Speak to type medicines and dosages.
  - Revenue and earnings tracking.
- **Patient Dashboard**: 
  - Book appointments with specific doctors.
  - View AI-driven health analysis.
  - **SOS Emergency**: One-tap emergency alert with simulated ambulance dispatch.
- **Admin Portal**: 
  - Full management of all users (Patients/Doctors).
  - Hospital settings control (logo, name, emergency contact).
  - Deep-dive analytics charts for appointments and revenue.

## 🛠️ Tech Stack

- **Frontend**: React.js, Chart.js (for analytics), React-Icons, React-Toastify.
- **Backend**: Node.js, Express.js.
- **Database**: MongoDB (Mongoose ODM).
- **AI Integration**: Google Generative AI (Gemini API).
- **Authentication**: JWT (JSON Web Tokens) & Bcrypt.js password hashing.
- **Styling**: Plain CSS for high performance and custom SaaS UI.

## 📋 Prerequisites

Before running the project, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (Recommended version 16.x or 18.x)
- [MongoDB](https://www.mongodb.com/try/download/community) (Running locally or a MongoDB Atlas URI)
- [NPM](https://www.npmjs.com/) (installed with Node.js)

## 🔧 Installation & Setup

### 1. Project Setup
Download or clone the project files and navigate to the root directory:
```bash
cd MedIntel
```

### 2. Backend Configuration
Navigate to the server folder and install dependencies:
```bash
cd server
npm install
```
Create a `.env` file in the `server` folder and add your credentials:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/medintel_db
JWT_SECRET=your_jwt_secret_key
GEMINI_API_KEY=your_google_gemini_api_key
```

### 3. Frontend Configuration
Navigate to the client folder and install dependencies:
```bash
cd ../client
npm install
```

## 🏃 Running the Application

You need to open two separate terminals to run the backend and frontend simultaneously.

### Terminal 1: Start Backend
```bash
cd server
npm run dev
```
*Wait for "MongoDB Connected" message.*

### Terminal 2: Start Frontend
```bash
cd client
npm run dev
```
The application will open at `http://localhost:5173`.

## 👤 Author

- **Sohail** - Lead Developer & Architect

## 📜 License

This project is for educational/hackathon purposes.
