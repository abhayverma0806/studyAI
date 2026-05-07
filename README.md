# StudyAI 🧠✨

Your personal AI-powered study companion. StudyAI uses Anthropic's Claude 3 to explain complex topics, summarize documents, generate dynamic practice quizzes, and serve as an interactive tutor.

## Features
- **Explain**: Get structured explanations with key points and real-world examples.
- **Summarize**: Instantly condense topics and documents into scannable bullet points.
- **Quiz Me**: Test your knowledge with dynamically generated multiple-choice questions.
- **Ask Anything**: Interactive chat interface for personalized tutoring.
- **Dashboard**: Track your study sessions, explored topics, and quizzes taken.

## Setup Instructions

### 1. Install Dependencies
Ensure you have Node.js installed, then run the following command in the project root:
```bash
npm install
```

### 2. Configure API Key
This application requires an Anthropic API key to function. 
1. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```
2. Open the newly created `.env` file and replace `your_api_key_here` with your actual Anthropic API key.

*(Note: The app is designed to fail gracefully. If you forget to add your API key, you will see a friendly in-app notification instead of the application crashing.)*

### 3. Run the Development Server
Start the Vite development server:
```bash
npm run dev
```

Visit the local URL provided in your terminal (usually `http://localhost:5173`) to start using StudyAI!

## Tech Stack
- **Framework**: React 19 + Vite
- **Styling**: Tailwind CSS v4
- **Routing**: React Router v7
- **Icons**: Lucide React
- **AI Integration**: Anthropic API (Claude 3 Sonnet)
