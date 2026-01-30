# FitXcel - AI-Powered Fitness MERN App

FitXcel is a comprehensive fitness web application that uses AI to provide personalized workout and diet recommendations. Built with the MERN stack (MongoDB, Express.js, React.js, Node.js), it features user authentication, fitness assessments, streak tracking, and an interactive chatbot.

## 🚀 Features

- **User Authentication**: JWT-based signup/login with email verification
- **Fitness Assessment**: Comprehensive quiz for personalized recommendations
- **AI Recommendations**: HuggingFace-powered workout and diet plans
- **Dashboard**: Progress tracking with charts and streak badges
- **Exercise Library**: Browse exercises with video tutorials and YouTube search
- **Diet Plans**: Detailed meal plans with nutritional information
- **Chatbot**: AI-powered fitness assistant
- **Responsive Design**: Beautiful UI with Tailwind CSS and animations

## 🛠️ Tech Stack

### Frontend
- React.js with React Router
- Tailwind CSS for styling
- Axios for API calls
- Chart.js for data visualization
- Lucide React for icons

### Backend
- Node.js with Express.js
- MongoDB with Mongoose
- JWT for authentication
- HuggingFace Inference API for AI
- YouTube Data API v3 for video search
- Express Validator for input validation

### Deployment
- Frontend: Vercel/Netlify (free tiers)
- Backend: Render (free tier)
- Database: MongoDB Atlas (free tier)

## 📁 Project Structure

```
fitxcel-mern/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── utils/          # API and utility functions
│   │   └── App.js
│   └── package.json
├── server/                 # Express backend
│   ├── controllers/        # Route controllers
│   ├── middleware/         # Custom middleware
│   ├── models/             # Mongoose models
│   ├── routes/             # API routes
│   ├── server.js
│   └── package.json
├── .env.example            # Environment variables template
└── README.md
```

## 🏃‍♂️ Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account (free)
- HuggingFace API key (optional, uses mocks if not provided)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/fitxcel-mern.git
   cd fitxcel-mern
   ```

2. **Backend Setup**
   ```bash
   cd server
   npm install
   cp .env.example .env
   # Edit .env with your MongoDB URI and other configs
   npm start
   ```

3. **Frontend Setup** (in a new terminal)
   ```bash
   cd client
   npm install
   npm start
   ```

4. **Access the app**
   - Frontend: http://localhost:3000
   - Backend: http://localhost:5000

## 🔧 Environment Variables

Create a `.env` file in the `server/` directory:

```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/fitxcel?retryWrites=true&w=majority
JWT_SECRET=your_jwt_secret_here
HUGGINGFACE_API_KEY=your_huggingface_api_key_here
YOUTUBE_API_KEY=your_youtube_api_key_here
PORT=5000
```

## 📡 API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login

### Assessment
- `POST /api/assessment` - Save user assessment

### AI Recommendations
- `GET /api/ai/recommend/:userId` - Get personalized plans

### Streaks
- `GET /api/streak/:userId` - Get user streak

### YouTube Search
- `GET /api/youtube-search?q={query}&pageToken={optional}` - Search YouTube videos

## 🎨 UI/UX Features

- Gradient backgrounds (Blue to Green)
- Smooth animations and transitions
- Responsive design for all devices
- Loading spinners and error handling
- Motivational elements and emojis
- Interactive charts and progress bars

## 🤖 AI Integration

The app uses HuggingFace's GPT-2 model to generate personalized fitness recommendations based on user assessments. If no API key is provided, it falls back to mock data.

## 🚀 Deployment

### Frontend (Vercel)
1. Push code to GitHub
2. Connect repository to Vercel
3. Set build command: `npm run build`
4. Set publish directory: `build`

### Backend (Render)
1. Connect GitHub repository
2. Set build command: `npm install`
3. Set start command: `npm start`
4. Add environment variables

### Database (MongoDB Atlas)
1. Create free cluster
2. Whitelist IP addresses
3. Create database user
4. Get connection string

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- HuggingFace for AI API
- MongoDB Atlas for database
- Tailwind CSS for styling
- React community for amazing tools

---

Made with 💪 for fitness enthusiasts everywhere!
