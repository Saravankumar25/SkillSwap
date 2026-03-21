# SkillSwap

A campus collaboration platform built with the MERN stack, enabling students to collaborate on projects, earn points, and build their skills.

## 🚀 Features

- **User Authentication**: Firebase Authentication with JWT authorization
- **Project Management**: Create, browse, and collaborate on projects
- **Skills Matching**: Find collaborators based on required skills
- **Points System**: Earn points through collaborations
- **Leaderboard**: Track top contributors
- **Profile Management**: Showcase skills and experience

## 🛠️ Tech Stack

**Frontend:**
- React 18 with Vite
- Firebase SDK (Authentication)
- Axios (API client)
- React Router v6

**Backend:**
- Node.js + Express.js
- MongoDB with Mongoose
- Firebase Admin SDK
- JWT for authorization

## 📁 Project Structure

```
SkillSwap/
├── backend/     # Express.js API server
└── frontend/    # React frontend
```

## 🚦 Quick Start

See [SETUP.md](SETUP.md) for detailed setup instructions.

### Prerequisites
- Node.js (v18+)
- MongoDB
- Firebase Project

### Installation

1. **Clone the repository** (if applicable)

2. **Backend Setup:**
```bash
cd backend
npm install
# Copy .env.example to .env and configure
npm run dev
```

3. **Frontend Setup:**
```bash
cd frontend
npm install
# Copy .env.example to .env and configure
npm run dev
```

## 📚 Documentation

- [Setup Guide](SETUP.md) - Detailed setup instructions
- [Architecture](implementation_plan.md) - System architecture and API design

## 🔐 Environment Variables

Both frontend and backend require environment configuration. See `.env.example` files in each directory.

## 🤝 Contributing

This is a campus collaboration platform. Contributions are welcome!

## 📄 License

ISC

---

Built with ❤️ for campus collaboration
