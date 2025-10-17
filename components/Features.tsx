'use client';

import { 
  ExclamationTriangleIcon, 
  ChartBarIcon, 
  BookOpenIcon, 
  ShieldExclamationIcon 
} from '@heroicons/react/24/outline';

const features = [
  {
    name: 'Automated Red-Flag Identification',
    description: 'Upload any contract (PDF, DOCX, TXT) and instantly receive a report flagging unusual, predatory, or high-risk clauses based on pre-trained AI models.',
    icon: ExclamationTriangleIcon,
    color: 'text-red-500',
  },
  {
    name: 'Comparative Clause Analysis',
    description: 'Compares specific contract clauses against a vast database of industry standards, best practices, and similar contracts, highlighting deviations.',
    icon: ChartBarIcon,
    color: 'text-blue-500',
  },
  {
    name: 'Jargon Simplification & Explanation',
    description: 'Translates complex legal terminology within the contract into plain, understandable language, providing clear definitions and implications.',
    icon: BookOpenIcon,
    color: 'text-green-500',
  },
  {
    name: 'Enforceability & Ambiguity Check',
    description: 'Analyzes contract language to identify vague statements, contradictions, or clauses that might be difficult to enforce legally.',
    icon: ShieldExclamationIcon,
    color: 'text-yellow-500',
  },
];

export function Features() {
  return (
    <div className="bg-gray-800 py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Powerful AI-Driven Features
          </h2>
          <p className="text-xl text-gray-300">
            Comprehensive contract analysis at your fingertips
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature) => (
            <div
              key={feature.name}
              className="bg-gray-900 p-8 rounded-lg border border-gray-700 hover:border-green-500 transition-colors shadow-lg"
            >
              <div className="flex items-center mb-4">
                <feature.icon className={`h-8 w-8 ${feature.color}`} />
                <h3 className="text-xl font-semibold text-white ml-3">
                  {feature.name}
                </h3>
              </div>
              <p className="text-gray-300">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
