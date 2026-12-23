# VoltGo – EV Charging Station Discovery App

**Discover. Locate. Charge.**

VoltGo is a cross-platform mobile application prototype designed to simplify the discovery of electric vehicle charging stations. It provides an intuitive interface for exploring charging stations, accessing QR scanning, and managing user profiles.

The project is being developed using React Native and Expo, with a Node.js backend and MongoDB database.

## Features

- **Home Dashboard:** Central dashboard with an overview of the VoltGo experience.
- **Explore Stations:** Browse demonstration EV charging station listings with search and filtering interfaces.
- **QR Scanner:** QR scanning interface for the charging workflow.
- **User Profile:** Profile screen with user information and demonstration statistics.
- **Cross-Platform UI:** Built with Expo and React Native for Android and web compatibility.

## Technology Stack

| Category | Technologies |
|---|---|
| Mobile App | React Native, Expo |
| Programming Language | TypeScript, JavaScript |
| Navigation | Expo Router |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Security | Helmet, CORS |
| Authentication | JWT (planned) |
| Build Tools | EAS Build |

## Project Structure

```text
VoltGo/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── server.js
│   ├── package.json
│   └── .gitignore
├── src/
│   ├── app/
│   │   ├── index.tsx
│   │   ├── explore.tsx
│   │   ├── scan.tsx
│   │   └── profile.tsx
│   └── components/
├── assets/
├── app.json
├── eas.json
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm
- Git
- Android emulator or compatible device

### 1. Clone the Repository

```bash
git clone https://github.com/Utkarsha-09/VoltGo.git
cd VoltGo
```

### 2. Install Mobile Dependencies

```bash
npm install
```

### 3. Start the Mobile Application

```bash
npx expo start
```

### 4. Backend Setup

Navigate to the backend directory:

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your