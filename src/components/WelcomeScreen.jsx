import React from 'react'
import { motion } from 'framer-motion'
import { 
  Sparkles, 
  MessageSquare, 
  Zap, 
  Brain, 
  Code, 
  Lightbulb,
  ArrowRight
} from 'lucide-react'

const WelcomeScreen = ({ onStartChat }) => {
  const suggestions = [
    {
      icon: <Code className="w-5 h-5" />,
      title: "Code Help",
      description: "Explain this code or help me debug",
      prompt: "Can you help me understand this JavaScript function?"
    },
    {
      icon: <Lightbulb className="w-5 h-5" />,
      title: "Creative Writing",
      description: "Write a story or creative content",
      prompt: "Write a short story about a robot learning to paint"
    },
    {
      icon: <Brain className="w-5 h-5" />,
      title: "Problem Solving",
      description: "Help me solve a complex problem",
      prompt: "How can I improve my productivity at work?"
    },
    {
      icon: <MessageSquare className="w-5 h-5" />,
      title: "General Chat",
      description: "Just have a conversation",
      prompt: "Tell me something interesting about space"
    }
  ]

  const handleSuggestionClick = (prompt) => {
    onStartChat()
    // You could emit an event or use a callback to set the input value
    setTimeout(() => {
      const input = document.querySelector('textarea')
      if (input) {
        input.value = prompt
        input.dispatchEvent(new Event('input', { bubbles: true }))
      }
    }, 100)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="flex flex-col items-center justify-center h-full text-center px-4"
    >
      {/* Main Welcome Content */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="mb-12"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="mx-auto mb-6 p-4 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full w-20 h-20 flex items-center justify-center"
        >
          <Sparkles className="w-10 h-10 text-white" />
        </motion.div>
        
        <h1 className="text-4xl md:text-6xl font-bold gradient-text mb-4">
          Welcome to Mini ChatGPT
        </h1>
        
        <p className="text-xl text-white/70 mb-8 max-w-2xl mx-auto">
          Your extraordinary AI assistant powered by advanced language models. 
          Ask me anything, get creative help, solve problems, or just chat!
        </p>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex items-center justify-center space-x-2 text-white/60"
        >
          <Zap className="w-5 h-5" />
          <span>Powered by OpenAI GPT</span>
        </motion.div>
      </motion.div>

      {/* Feature Cards */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl w-full mb-8"
      >
        {suggestions.map((suggestion, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 + index * 0.1 }}
            whileHover={{ scale: 1.02, y: -5 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleSuggestionClick(suggestion.prompt)}
            className="glass-effect rounded-2xl p-6 cursor-pointer hover:bg-white/20 transition-all duration-300 group"
          >
            <div className="flex items-start space-x-4">
              <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg group-hover:scale-110 transition-transform">
                {suggestion.icon}
              </div>
              <div className="flex-1 text-left">
                <h3 className="text-lg font-semibold text-white mb-2">
                  {suggestion.title}
                </h3>
                <p className="text-white/70 text-sm mb-3">
                  {suggestion.description}
                </p>
                <div className="flex items-center text-blue-400 text-sm group-hover:text-blue-300 transition-colors">
                  <span>Try it</span>
                  <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Quick Start */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="text-center"
      >
        <p className="text-white/60 mb-4">Or start typing your question below</p>
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="inline-block"
        >
          <ArrowRight className="w-6 h-6 text-white/40 rotate-90" />
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

export default WelcomeScreen
