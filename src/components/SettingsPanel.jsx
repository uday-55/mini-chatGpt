import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Settings as SettingsIcon, Zap, Thermometer, Hash } from 'lucide-react'

const SettingsPanel = ({ settings, onSettingsChange, onClose }) => {
  const models = [
    { id: 'gpt-3.5-turbo', name: 'GPT-3.5 Turbo', description: 'Fast and efficient' },
    { id: 'gpt-4', name: 'GPT-4', description: 'Most capable model' },
    { id: 'gpt-4-turbo', name: 'GPT-4 Turbo', description: 'Latest and fastest' }
  ]

  const handleSettingChange = (key, value) => {
    onSettingsChange(prev => ({
      ...prev,
      [key]: value
    }))
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="glass-effect rounded-2xl p-6 max-w-md w-full max-h-[80vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg">
                <SettingsIcon className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-xl font-bold text-white">Settings</h2>
            </div>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              className="p-2 glass-effect rounded-lg hover:bg-white/20 transition-colors"
            >
              <X className="w-5 h-5" />
            </motion.button>
          </div>

          {/* Settings Content */}
          <div className="space-y-6">
            {/* Model Selection */}
            <div>
              <label className="flex items-center space-x-2 text-white font-medium mb-3">
                <Zap className="w-4 h-4" />
                <span>AI Model</span>
              </label>
              <div className="space-y-2">
                {models.map((model) => (
                  <motion.label
                    key={model.id}
                    whileHover={{ scale: 1.02 }}
                    className="flex items-center space-x-3 p-3 glass-effect rounded-lg cursor-pointer hover:bg-white/10 transition-colors"
                  >
                    <input
                      type="radio"
                      name="model"
                      value={model.id}
                      checked={settings.model === model.id}
                      onChange={(e) => handleSettingChange('model', e.target.value)}
                      className="w-4 h-4 text-blue-500 bg-transparent border-2 border-white/30 rounded-full focus:ring-blue-500 focus:ring-2"
                    />
                    <div className="flex-1">
                      <div className="text-white font-medium">{model.name}</div>
                      <div className="text-white/60 text-sm">{model.description}</div>
                    </div>
                  </motion.label>
                ))}
              </div>
            </div>

            {/* Temperature */}
            <div>
              <label className="flex items-center space-x-2 text-white font-medium mb-3">
                <Thermometer className="w-4 h-4" />
                <span>Creativity (Temperature)</span>
              </label>
              <div className="space-y-3">
                <input
                  type="range"
                  min="0"
                  max="2"
                  step="0.1"
                  value={settings.temperature}
                  onChange={(e) => handleSettingChange('temperature', parseFloat(e.target.value))}
                  className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer slider"
                />
                <div className="flex justify-between text-sm text-white/60">
                  <span>Focused (0.0)</span>
                  <span className="text-white font-medium">{settings.temperature}</span>
                  <span>Creative (2.0)</span>
                </div>
                <div className="text-xs text-white/50">
                  Lower values make responses more focused and deterministic, higher values make them more creative and random.
                </div>
              </div>
            </div>

            {/* Max Tokens */}
            <div>
              <label className="flex items-center space-x-2 text-white font-medium mb-3">
                <Hash className="w-4 h-4" />
                <span>Max Response Length</span>
              </label>
              <div className="space-y-3">
                <input
                  type="range"
                  min="100"
                  max="4000"
                  step="100"
                  value={settings.maxTokens}
                  onChange={(e) => handleSettingChange('maxTokens', parseInt(e.target.value))}
                  className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer slider"
                />
                <div className="flex justify-between text-sm text-white/60">
                  <span>Short (100)</span>
                  <span className="text-white font-medium">{settings.maxTokens} tokens</span>
                  <span>Long (4000)</span>
                </div>
                <div className="text-xs text-white/50">
                  Maximum number of tokens in the response. Higher values allow for longer responses.
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-6 pt-4 border-t border-white/20"
          >
            <p className="text-xs text-white/50 text-center">
              Settings are saved automatically and apply to new conversations.
            </p>
          </motion.div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default SettingsPanel
