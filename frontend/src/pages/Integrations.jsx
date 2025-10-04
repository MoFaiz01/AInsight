import React, { useEffect, useState } from 'react'
import { supabase } from '../utils/supabaseClient'

function Integrations() {
  const [integrations, setIntegrations] = useState([
    { name: 'Slack', connected: false, description: 'Receive alerts and insights in Slack channels.' },
    { name: 'Notion', connected: false, description: 'Sync insights and reports to Notion pages.' },
    { name: 'Email', connected: true, description: 'Send automated email digests and alerts.' },
    { name: 'Google News', connected: false, description: 'Monitor news sources for competitor mentions.' },
    { name: 'Twitter', connected: false, description: 'Track social media activity and mentions.' },
    { name: 'LinkedIn', connected: false, description: 'Monitor professional network updates.' },
  ])

  const handleConnect = (integrationName) => {
    // Simulate connection process
    setIntegrations(integrations.map(int =>
      int.name === integrationName ? { ...int, connected: !int.connected } : int
    ))
    // In real app, this would trigger OAuth flow or API key setup
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-heading mb-6">Integrations</h1>
      <p className="text-gray-600 mb-8">Connect third-party services to enhance your competitive intelligence workflow.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {integrations.map((integration) => (
          <div key={integration.name} className="bg-white p-6 rounded shadow">
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-xl font-semibold">{integration.name}</h2>
              <span className={`px-2 py-1 text-xs rounded-full ${
                integration.connected ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
              }`}>
                {integration.connected ? 'Connected' : 'Not Connected'}
              </span>
            </div>
            <p className="text-gray-600 mb-4">{integration.description}</p>
            <button
              onClick={() => handleConnect(integration.name)}
              className={`w-full px-4 py-2 rounded ${
                integration.connected
                  ? 'bg-red-600 text-white hover:bg-red-700'
                  : 'bg-primary text-white hover:bg-primary-dark'
              }`}
            >
              {integration.connected ? 'Disconnect' : 'Connect'}
            </button>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-white p-6 rounded shadow">
        <h2 className="text-2xl font-heading mb-4">API Keys</h2>
        <p className="text-gray-600 mb-4">Configure API keys for data sources and integrations.</p>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">OpenAI API Key</label>
            <input
              type="password"
              className="w-full p-2 border border-gray-300 rounded"
              placeholder="sk-..."
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">ScrapingBee API Key</label>
            <input
              type="password"
              className="w-full p-2 border border-gray-300 rounded"
              placeholder="Enter API key"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">NewsAPI Key</label>
            <input
              type="password"
              className="w-full p-2 border border-gray-300 rounded"
              placeholder="Enter API key"
            />
          </div>
          <button className="bg-primary text-white px-4 py-2 rounded hover:bg-primary-dark">
            Save API Keys
          </button>
        </div>
      </div>
    </div>
  )
}

export default Integrations
