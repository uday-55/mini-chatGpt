import axios from 'axios'

const API_BASE_URL = 'http://localhost:8000'

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor
api.interceptors.request.use(
  (config) => {
    console.log('Making API request:', config.method?.toUpperCase(), config.url)
    return config
  },
  (error) => {
    console.error('Request error:', error)
    return Promise.reject(error)
  }
)

// Response interceptor
api.interceptors.response.use(
  (response) => {
    console.log('API response:', response.status, response.config.url)
    return response
  },
  (error) => {
    console.error('API error:', error.response?.status, error.response?.data || error.message)
    return Promise.reject(error)
  }
)

export const chatAPI = {
  // Send a message to the chat API
  async sendMessage(messages, settings = {}) {
    try {
      const response = await api.post('/chat', {
        messages: messages.map(msg => ({
          role: msg.role,
          content: msg.content
        })),
        model: settings.model || 'gpt-3.5-turbo',
        temperature: settings.temperature || 0.7,
        max_tokens: settings.maxTokens || 1000,
        stream: false
      })
      
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.detail || 'Failed to send message')
    }
  },

  // Send a streaming message
  async sendStreamingMessage(messages, settings = {}, onChunk) {
    try {
      const response = await fetch(`${API_BASE_URL}/chat/stream`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: messages.map(msg => ({
            role: msg.role,
            content: msg.content
          })),
          model: settings.model || 'gpt-3.5-turbo',
          temperature: settings.temperature || 0.7,
          max_tokens: settings.maxTokens || 1000,
          stream: true
        })
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const reader = response.body.getReader()
      const decoder = new TextDecoder()
      let buffer = ''

      while (true) {
        const { done, value } = await reader.read()
        
        if (done) break

        buffer += decoder.decode(value, { stream: true })
        const lines = buffer.split('\n')
        buffer = lines.pop() || ''

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            try {
              const data = JSON.parse(line.slice(6))
              if (data.error) {
                throw new Error(data.error)
              }
              if (data.done) {
                return
              }
              if (data.content && onChunk) {
                onChunk(data.content)
              }
            } catch (parseError) {
              console.error('Error parsing streaming data:', parseError)
            }
          }
        }
      }
    } catch (error) {
      throw new Error(error.message || 'Failed to send streaming message')
    }
  },

  // Get available models
  async getModels() {
    try {
      const response = await api.get('/models')
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.detail || 'Failed to get models')
    }
  },

  // Save chat history
  async saveChatHistory(sessionId, messages) {
    try {
      const response = await api.post(`/chat/history/${sessionId}`, messages)
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.detail || 'Failed to save chat history')
    }
  },

  // Get chat history
  async getChatHistory(sessionId) {
    try {
      const response = await api.get(`/chat/history/${sessionId}`)
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.detail || 'Failed to get chat history')
    }
  },

  // Health check
  async healthCheck() {
    try {
      const response = await api.get('/health')
      return response.data
    } catch (error) {
      throw new Error('API is not available')
    }
  }
}

export default api
