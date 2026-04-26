# ▲ MockAPI Pro

MockAPI Pro is a free, beautifully designed fake REST API generator for modern developers. It provides exactly **50 dynamic RESTful endpoints** automatically generated using Node.js, Express, and MongoDB Atlas.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FMugunth007%2Fmockapi-pro&env=MONGODB_URI)

## 🌐 Live Demo
The API is currently live and deployed via Vercel Serverless Functions:
**[https://api-backend-iota-two.vercel.app](https://api-backend-iota-two.vercel.app)**

## 🚀 Features
- **Accentricity UI**: Features an incredible, dark-themed, glassmorphic standalone landing page with an interactive API playground.
- **50 Endpoints**: 10 dynamically mapped resources (Users, Posts, Products, Photos, etc) mapping to full CRUD operations (GET all, GET by ID, POST, PUT, DELETE).
- **Automated Seeder**: Pre-configured `faker.js` seeding engine. Run one command to dynamically populate your MongoDB database with thousands of mock records.

## 🛠 Getting Started

### 1. Clone & Install
```bash
git clone https://github.com/Mugunth007/mockapi-pro.git
cd mockapi-pro
npm install
```

### 2. Configure Database
Create a `.env` file in the root directory:
```
PORT=3000
MONGODB_URI=your_mongodb_connection_string
```

### 3. Seed Database 
Generate automatic dummy data:
```bash
npm run seed
```

### 4. Run Locally
```bash
npm run dev
```
Navigate to `http://localhost:3000` to view the frontend documentation and API.
