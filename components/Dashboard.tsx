'use client';

import { useState } from 'react';
import { UploadContract } from './UploadContract';
import { ContractList } from './ContractList';
import { SubscriptionPanel } from './SubscriptionPanel';

type TabType = 'upload' | 'contracts' | 'subscription';

export function Dashboard() {
  const [activeTab, setActiveTab] = useState<TabType>('upload');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white mb-6">Dashboard</h2>
        
        <div className="flex space-x-4 border-b border-gray-700">
          <button
            onClick={() => setActiveTab('upload')}
            className={`px-6 py-3 font-semibold transition-colors ${
              activeTab === 'upload'
                ? 'text-green-500 border-b-2 border-green-500'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Upload Contract
          </button>
          <button
            onClick={() => setActiveTab('contracts')}
            className={`px-6 py-3 font-semibold transition-colors ${
              activeTab === 'contracts'
                ? 'text-green-500 border-b-2 border-green-500'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            My Contracts
          </button>
          <button
            onClick={() => setActiveTab('subscription')}
            className={`px-6 py-3 font-semibold transition-colors ${
              activeTab === 'subscription'
                ? 'text-green-500 border-b-2 border-green-500'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Subscription
          </button>
        </div>
      </div>

      <div className="bg-gray-800 rounded-lg p-8 border border-gray-700 shadow-lg">
        {activeTab === 'upload' && <UploadContract />}
        {activeTab === 'contracts' && <ContractList />}
        {activeTab === 'subscription' && <SubscriptionPanel />}
      </div>
    </div>
  );
}
