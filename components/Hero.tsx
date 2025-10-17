'use client';

import { useConnect } from 'wagmi';
import { DocumentMagnifyingGlassIcon } from '@heroicons/react/24/outline';

export function Hero() {
  const { connect, connectors } = useConnect();

  const handleConnect = () => {
    if (connectors[0]) {
      connect({ connector: connectors[0] });
    }
  };

  return (
    <div className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center">
          <div className="flex justify-center mb-8">
            <DocumentMagnifyingGlassIcon className="h-24 w-24 text-green-500" />
          </div>
          <h1 className="text-5xl font-bold mb-6">
            AI Contract Auditor
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Instantly flags risky clauses in legal contracts using AI. Upload any contract and receive an immediate AI-driven assessment highlighting perilous clauses, hidden liabilities, and areas needing clarity.
          </p>
          <button
            onClick={handleConnect}
            className="bg-green-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-600 transition-colors shadow-lg"
          >
            Get Started with Abstract Wallet
          </button>
          <p className="text-sm text-gray-400 mt-4">
            Powered by Abstract Global Wallet - No seed phrases required
          </p>
        </div>
      </div>
    </div>
  );
}
