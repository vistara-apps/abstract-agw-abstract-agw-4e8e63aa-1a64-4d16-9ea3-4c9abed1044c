'use client';

import { useState } from 'react';
import { CheckIcon } from '@heroicons/react/24/outline';

const plans = [
  {
    name: 'Basic',
    price: '0.01 ETH',
    period: 'month',
    features: [
      '5 contract analyses per month',
      'Basic red-flag detection',
      'Email support',
      'PDF export',
    ],
    color: 'blue',
  },
  {
    name: 'Professional',
    price: '0.05 ETH',
    period: 'month',
    features: [
      '50 contract analyses per month',
      'Advanced AI analysis',
      'Comparative clause analysis',
      'Priority support',
      'API access',
    ],
    color: 'green',
    popular: true,
  },
  {
    name: 'Enterprise',
    price: '0.15 ETH',
    period: 'month',
    features: [
      'Unlimited contract analyses',
      'Full AI suite',
      'Custom integrations',
      'Dedicated support',
      'White-label options',
      'Team collaboration',
    ],
    color: 'purple',
  },
];

export function SubscriptionPanel() {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const handleSubscribe = (planName: string) => {
    setSelectedPlan(planName);
    // Here you would integrate with AGW for payment
    alert(`Subscribing to ${planName} plan via Abstract Wallet`);
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-2xl font-bold text-white mb-2">Choose Your Plan</h3>
        <p className="text-gray-300">
          Select the perfect plan for your contract auditing needs
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`bg-gray-900 rounded-lg p-6 border-2 ${
              plan.popular ? 'border-green-500' : 'border-gray-700'
            } hover:border-green-500 transition-colors relative shadow-lg`}
          >
            {plan.popular && (
              <div className="absolute top-0 right-0 bg-green-500 text-white px-3 py-1 rounded-bl-lg rounded-tr-lg text-sm font-semibold">
                Popular
              </div>
            )}
            
            <div className="text-center mb-6">
              <h4 className="text-xl font-bold text-white mb-2">{plan.name}</h4>
              <div className="text-3xl font-bold text-green-500 mb-1">
                {plan.price}
              </div>
              <p className="text-gray-400 text-sm">per {plan.period}</p>
            </div>

            <ul className="space-y-3 mb-6">
              {plan.features.map((feature, index) => (
                <li key={index} className="flex items-start space-x-2">
                  <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-300 text-sm">{feature}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={() => handleSubscribe(plan.name)}
              className={`w-full py-3 rounded-lg font-semibold transition-colors shadow-md ${
                plan.popular
                  ? 'bg-green-500 text-white hover:bg-green-600'
                  : 'bg-gray-700 text-white hover:bg-gray-600'
              }`}
            >
              Subscribe Now
            </button>
          </div>
        ))}
      </div>

      <div className="bg-blue-500 bg-opacity-10 border border-blue-500 rounded-lg p-6">
        <h4 className="text-lg font-semibold text-blue-500 mb-2">
          💡 Payment via Abstract Wallet
        </h4>
        <p className="text-gray-300 text-sm">
          All subscriptions are processed securely through your Abstract Global Wallet. 
          Enjoy gasless transactions and seamless payment experience powered by account abstraction.
        </p>
      </div>
    </div>
  );
}
