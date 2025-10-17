'use client';

import { useState, useRef } from 'react';
import { DocumentArrowUpIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

export function UploadContract() {
  const [file, setFile] = useState<File | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setAnalyzed(false);
    }
  };

  const handleAnalyze = async () => {
    if (!file) return;
    
    setAnalyzing(true);
    
    // Simulate AI analysis
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    setAnalyzing(false);
    setAnalyzed(true);
  };

  const handleChooseFile = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <DocumentArrowUpIcon className="h-16 w-16 text-green-500 mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-white mb-2">Upload Contract for Analysis</h3>
        <p className="text-gray-300">
          Supported formats: PDF, DOCX, TXT
        </p>
      </div>

      <div className="border-2 border-dashed border-gray-600 rounded-lg p-12 text-center hover:border-green-500 transition-colors">
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.docx,.txt"
          onChange={handleFileChange}
          className="hidden"
        />
        
        {!file ? (
          <div>
            <button
              onClick={handleChooseFile}
              className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-colors shadow-md"
            >
              Choose File
            </button>
            <p className="text-gray-400 mt-4">or drag and drop your contract here</p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="bg-gray-900 p-4 rounded-lg inline-block">
              <p className="text-white font-semibold">{file.name}</p>
              <p className="text-gray-400 text-sm">{(file.size / 1024).toFixed(2)} KB</p>
            </div>
            
            <div className="flex justify-center space-x-4">
              <button
                onClick={handleChooseFile}
                className="bg-gray-700 text-white px-6 py-2 rounded-lg hover:bg-gray-600 transition-colors"
              >
                Change File
              </button>
              <button
                onClick={handleAnalyze}
                disabled={analyzing}
                className="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 transition-colors shadow-md disabled:bg-gray-600 disabled:cursor-not-allowed"
              >
                {analyzing ? 'Analyzing...' : 'Analyze Contract'}
              </button>
            </div>
          </div>
        )}
      </div>

      {analyzing && (
        <div className="bg-blue-500 bg-opacity-10 border border-blue-500 rounded-lg p-6 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-blue-500 font-semibold">Analyzing contract with AI...</p>
          <p className="text-gray-300 text-sm mt-2">This may take a few moments</p>
        </div>
      )}

      {analyzed && (
        <div className="bg-green-500 bg-opacity-10 border border-green-500 rounded-lg p-6">
          <div className="flex items-center justify-center mb-4">
            <CheckCircleIcon className="h-12 w-12 text-green-500" />
          </div>
          <h4 className="text-xl font-bold text-white text-center mb-4">Analysis Complete!</h4>
          
          <div className="space-y-4">
            <div className="bg-gray-900 p-4 rounded-lg">
              <h5 className="text-red-500 font-semibold mb-2">🚨 Red Flags Detected: 3</h5>
              <ul className="text-gray-300 text-sm space-y-1 ml-4">
                <li>• Unlimited liability clause in Section 4.2</li>
                <li>• Ambiguous termination terms in Section 7.1</li>
                <li>• Non-standard indemnification in Section 9.3</li>
              </ul>
            </div>

            <div className="bg-gray-900 p-4 rounded-lg">
              <h5 className="text-blue-500 font-semibold mb-2">📊 Comparative Analysis</h5>
              <p className="text-gray-300 text-sm">
                2 clauses deviate significantly from industry standards
              </p>
            </div>

            <div className="bg-gray-900 p-4 rounded-lg">
              <h5 className="text-green-500 font-semibold mb-2">📖 Simplified Terms: 12</h5>
              <p className="text-gray-300 text-sm">
                Complex legal jargon translated to plain language
              </p>
            </div>

            <div className="bg-gray-900 p-4 rounded-lg">
              <h5 className="text-yellow-500 font-semibold mb-2">⚠️ Ambiguity Issues: 5</h5>
              <p className="text-gray-300 text-sm">
                Vague statements that may lead to disputes
              </p>
            </div>
          </div>

          <button className="w-full mt-6 bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-colors shadow-md">
            View Detailed Report
          </button>
        </div>
      )}
    </div>
  );
}
