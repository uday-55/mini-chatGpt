# 🚀 Mini ChatGPT - Extraordinary AI Assistant

An extraordinary mini ChatGPT clone built with modern technologies, featuring a beautiful UI, real-time chat, and advanced AI capabilities.

![Mini ChatGPT](https://img.shields.io/badge/Mini%20ChatGPT-Extraordinary-blue?style=for-the-badge&logo=openai)
![React](https://img.shields.io/badge/React-18.2.0-blue?style=for-the-badge&logo=react)
![FastAPI](https://img.shields.io/badge/FastAPI-0.104.1-green?style=for-the-badge&logo=fastapi)
![OpenAI](https://img.shields.io/badge/OpenAI-GPT--3.5%20%7C%20GPT--4-orange?style=for-the-badge&logo=openai)

## ✨ Features

### 🎨 **Extraordinary UI/UX**
- **Beautiful Gradient Design**: Stunning glass-morphism effects with gradient backgrounds
- **Smooth Animations**: Framer Motion animations for delightful interactions
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Dark Theme**: Modern dark theme with purple-blue gradients
- **Real-time Typing Indicators**: Visual feedback during AI responses

### 🤖 **Advanced AI Features**
- **Multiple Models**: Support for GPT-3.5 Turbo, GPT-4, and GPT-4 Turbo
- **Customizable Settings**: Adjust temperature, max tokens, and model selection
- **Streaming Responses**: Real-time streaming for faster response delivery
- **Code Highlighting**: Syntax highlighting for code blocks
- **Markdown Support**: Rich text formatting with markdown rendering

### 💬 **Chat Features**
- **Message History**: Persistent chat history with timestamps
- **Copy Messages**: One-click copy for AI responses
- **New Chat**: Start fresh conversations anytime
- **Error Handling**: Graceful error handling with user-friendly messages
- **Welcome Screen**: Interactive welcome screen with suggested prompts

### 🛠 **Technical Features**
- **FastAPI Backend**: High-performance Python backend
- **React Frontend**: Modern React with hooks and context
- **CORS Support**: Proper cross-origin resource sharing
- **Environment Variables**: Secure API key management
- **Health Checks**: API health monitoring

## 🏗️ Architecture

```
mini-chatgpt/
├── backend/                 # FastAPI backend
│   ├── main.py             # Main API server
│   └── __init__.py
├── src/                    # React frontend
│   ├── components/         # React components
│   │   ├── ChatMessage.jsx
│   │   ├── SettingsPanel.jsx
│   │   └── WelcomeScreen.jsx
│   ├── services/           # API services
│   │   └── api.js
│   ├── App.jsx            # Main app component
│   ├── main.jsx           # React entry point
│   └── index.css          # Global styles
├── requirements.txt        # Python dependencies
├── package.json           # Node.js dependencies
├── tailwind.config.js     # Tailwind CSS config
├── vite.config.js         # Vite configuration
└── README.md              # This file
```

## 🚀 Quick Start

### Prerequisites
- **Python 3.8+**
- **Node.js 16+**
- **OpenAI API Key**

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd mini-chatgpt
```

### 2. Backend Setup
```bash
# Install Python dependencies
pip install -r requirements.txt

# Set up environment variables
cp env.example .env
# Edit .env and add your OpenAI API key
```

### 3. Frontend Setup
```bash
# Install Node.js dependencies
npm install

# Start the development server
npm run dev
```

### 4. Start the Backend
```bash
# In a separate terminal
cd backend
python main.py
```

### 5. Access the Application
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:

```env
OPENAI_API_KEY=your_openai_api_key_here
PORT=8000
FRONTEND_URL=http://localhost:5173
```

### API Settings
The application supports various OpenAI models:
- **GPT-3.5 Turbo**: Fast and cost-effective
- **GPT-4**: Most capable model
- **GPT-4 Turbo**: Latest and fastest

## 📱 Usage

### Basic Chat
1. Open the application in your browser
2. Type your message in the input field
3. Press Enter or click Send
4. Wait for the AI response

### Advanced Features
- **Settings Panel**: Click the settings icon to adjust model, temperature, and max tokens
- **Copy Messages**: Hover over AI messages and click the copy icon
- **New Chat**: Click the trash icon to start a fresh conversation
- **Suggested Prompts**: Use the welcome screen suggestions to get started

### Keyboard Shortcuts
- **Enter**: Send message
- **Shift + Enter**: New line in message
- **Escape**: Close settings panel

## 🎨 Customization

### Styling
The application uses Tailwind CSS with custom configurations:
- **Colors**: Custom gradient color palette
- **Animations**: Framer Motion animations
- **Glass Effects**: Backdrop blur and transparency effects

### Adding New Features
1. **Backend**: Add new endpoints in `backend/main.py`
2. **Frontend**: Create new components in `src/components/`
3. **API**: Extend the API service in `src/services/api.js`

## 🚀 Deployment

### Production Build
```bash
# Build the frontend
npm run build

# The built files will be in the 'dist' directory
```

### Docker Deployment
```dockerfile
# Dockerfile example
FROM python:3.9-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY backend/ ./backend/
EXPOSE 8000
CMD ["python", "backend/main.py"]
```

### Environment Setup
- Set production environment variables
- Configure CORS for your domain
- Set up proper logging and monitoring

## 🔒 Security

- **API Keys**: Never commit API keys to version control
- **CORS**: Configured for specific origins
- **Input Validation**: All inputs are validated
- **Error Handling**: Graceful error handling without exposing sensitive data

## 🐛 Troubleshooting

### Common Issues

1. **API Key Error**
   - Ensure your OpenAI API key is correctly set in `.env`
   - Check that the key has sufficient credits

2. **CORS Errors**
   - Verify the frontend URL in CORS settings
   - Check that both frontend and backend are running

3. **Connection Issues**
   - Ensure both servers are running on correct ports
   - Check firewall settings

4. **Build Errors**
   - Clear node_modules and reinstall: `rm -rf node_modules && npm install`
   - Check Node.js version compatibility

## 📊 Performance

- **Frontend**: Optimized with Vite for fast development and builds
- **Backend**: FastAPI for high-performance API responses
- **Caching**: Implemented for better performance
- **Lazy Loading**: Components loaded on demand

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- **OpenAI** for providing the GPT models
- **React** and **FastAPI** communities
- **Tailwind CSS** for the beautiful styling framework
- **Framer Motion** for smooth animations

## 📞 Support

If you encounter any issues or have questions:
1. Check the troubleshooting section
2. Review the API documentation at `/docs`
3. Open an issue on GitHub

---

**Built with ❤️ for extraordinary AI experiences**
