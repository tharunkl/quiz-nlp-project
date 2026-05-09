# React Frontend - AI-Based Quiz Generator

Modern, responsive React frontend for the AI-Based Quiz Generator with beautiful UI and smooth interactions.

## Features

✨ **Modern UI**
- Clean, intuitive interface with gradient design
- Responsive layout (mobile, tablet, desktop)
- Smooth animations and transitions

🎯 **Quiz Generation**
- Text input form with character counter
- Customizable number of questions (1-20)
- Real-time validation

📝 **Interactive Quiz**
- Progress bar showing quiz completion
- Question navigation (previous/next)
- Quick navigation preview
- Instant feedback on selections

📊 **Results & Analytics**
- Detailed score with percentage
- Question-by-question review
- Correct/incorrect answer comparison
- Difficulty level indicators

## Tech Stack

- **React 18**: UI framework
- **Axios**: HTTP client for API calls
- **CSS3**: Modern styling with animations
- **JavaScript ES6+**: Modern JavaScript

## Installation

### Prerequisites
- Node.js 14+ and npm 6+
- Backend API running at `http://localhost:8000`

### Setup

1. **Navigate to frontend directory**
```bash
cd frontend
```

2. **Install dependencies**
```bash
npm install
```

3. **Create environment file**
```bash
cp .env.example .env
```

4. **Edit `.env` if needed** (API URL configuration)
```
REACT_APP_API_URL=http://localhost:8000
```

## Running the Frontend

### Development Mode
```bash
npm start
```

The application will open at `http://localhost:3000`

### Production Build
```bash
npm run build
```

This creates an optimized production build in the `build/` directory.

### Run Tests
```bash
npm test
```

## Project Structure

```
frontend/
├── public/
│   └── index.html              # Main HTML file
├── src/
│   ├── components/
│   │   ├── QuizForm.jsx        # Quiz generation form
│   │   ├── QuizDisplay.jsx     # Quiz display and interaction
│   │   ├── Results.jsx         # Results and score display
│   │   └── Loading.jsx         # Loading spinner
│   ├── services/
│   │   └── api.js              # API client and endpoints
│   ├── styles/
│   │   ├── index.css           # Global styles
│   │   ├── App.css             # App layout styles
│   │   └── components.css      # Component styles
│   ├── App.js                  # Main App component
│   └── index.js                # Entry point
├── package.json                # Dependencies and scripts
├── .env.example                # Environment template
├── .gitignore                  # Git ignore rules
└── README.md                   # This file
```

## Component Architecture

### App.js
Main component managing state and navigation between screens:
- Form submission
- Quiz data management
- User answers tracking
- Error handling

### QuizForm.jsx
Form for quiz generation:
- Text input with validation
- Question count selector
- Character counter
- Tips and best practices

### QuizDisplay.jsx
Interactive quiz display:
- Question rendering
- Multiple choice options
- Question navigation
- Progress tracking
- Question preview

### Results.jsx
Results and scoring:
- Score calculation
- Statistics display
- Question review
- Answer comparison

### Loading.jsx
Loading indicator during quiz generation

## API Integration

The frontend communicates with the FastAPI backend:

**Base URL:** `http://localhost:8000`

**Endpoints:**
- `POST /api/quiz/generate` - Generate quiz from text
- `GET /health` - Health check

See [api.js](src/services/api.js) for detailed API configuration.

## Styling

The project uses CSS3 with:
- **Gradients**: Linear gradients for modern look
- **Flexbox/Grid**: Responsive layouts
- **Animations**: Smooth transitions and loading states
- **Mobile-first**: Responsive design approach

### Color Scheme
- Primary: #667eea (Purple)
- Secondary: #764ba2 (Dark Purple)
- Success: #4CAF50 (Green)
- Error: #F44336 (Red)

## Running Backend & Frontend Together

### Terminal 1 - Backend
```bash
cd quiz-nlp-project
python main.py
```

### Terminal 2 - Frontend
```bash
cd quiz-nlp-project/frontend
npm start
```

Both will run on their default ports:
- Frontend: http://localhost:3000
- Backend: http://localhost:8000

## Troubleshooting

### CORS Issues
If you get CORS errors, ensure:
1. Backend is running and accessible
2. API URL in `.env` matches backend URL
3. Backend CORS middleware is configured

### API Connection Errors
- Check backend is running on `http://localhost:8000`
- Verify `.env` file has correct `REACT_APP_API_URL`
- Restart frontend after changing `.env`

### Styling Issues
- Clear browser cache (Ctrl+Shift+Delete)
- Hard refresh (Ctrl+Shift+R)
- Check CSS in browser DevTools

## Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel, Netlify, or similar

1. **Build the optimized production version**
```bash
npm run build
```

2. **Connect your environment variables**
```
REACT_APP_API_URL=https://your-api-url.com
```

3. **Deploy the `build/` folder**

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Lazy component loading
- Optimized CSS and animations
- Minimal external dependencies
- Efficient API calls with Axios

## Future Enhancements

- [ ] Dark mode support
- [ ] Quiz history and saved quizzes
- [ ] Export results as PDF
- [ ] Share quizzes with others
- [ ] Customizable themes
- [ ] Offline quiz mode
- [ ] PWA support

## License

MIT License

## Support

For issues or questions, please refer to the main project README or contact support.
