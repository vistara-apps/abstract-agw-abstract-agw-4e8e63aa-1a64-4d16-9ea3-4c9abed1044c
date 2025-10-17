'use client';

import { DocumentTextIcon, EyeIcon } from '@heroicons/react/24/outline';

const mockContracts = [
  {
    id: '1',
    fileName: 'Employment_Agreement_2024.pdf',
    uploadDate: '2024-01-15',
    status: 'analyzed',
    redFlags: 3,
  },
  {
    id: '2',
    fileName: 'Vendor_Contract_ABC.docx',
    uploadDate: '2024-01-14',
    status: 'analyzed',
    redFlags: 1,
  },
  {
    id: '3',
    fileName: 'NDA_Template.pdf',
    uploadDate: '2024-01-13',
    status: 'analyzed',
    redFlags: 0,
  },
];

export function ContractList() {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-2xl font-bold text-white mb-2">My Contracts</h3>
        <p className="text-gray-300">View and manage your analyzed contracts</p>
      </div>

      <div className="space-y-4">
        {mockContracts.map((contract) => (
          <div
            key={contract.id}
            className="bg-gray-900 p-6 rounded-lg border border-gray-700 hover:border-green-500 transition-colors"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-4">
                <DocumentTextIcon className="h-8 w-8 text-green-500 flex-shrink-0" />
                <div>
                  <h4 className="text-lg font-semibold text-white mb-1">
                    {contract.fileName}
                  </h4>
                  <p className="text-sm text-gray-400">
                    Uploaded: {new Date(contract.uploadDate).toLocaleDateString()}
                  </p>
                  <div className="flex items-center space-x-4 mt-2">
                    <span className="text-sm text-green-500">
                      Status: {contract.status}
                    </span>
                    <span className={`text-sm ${contract.redFlags > 0 ? 'text-red-500' : 'text-green-500'}`}>
                      Red Flags: {contract.redFlags}
                    </span>
                  </div>
                </div>
              </div>
              
              <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors flex items-center space-x-2 shadow-md">
                <EyeIcon className="h-5 w-5" />
                <span>View Report</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {mockContracts.length === 0 && (
        <div className="text-center py-12">
          <DocumentTextIcon className="h-16 w-16 text-gray-600 mx-auto mb-4" />
          <p className="text-gray-400">No contracts uploaded yet</p>
        </div>
      )}
    </div>
  );
}
