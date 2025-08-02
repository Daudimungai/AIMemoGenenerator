import React from 'react';
import { MemoData } from '../App';

interface MemoPreviewProps {
  memoData: MemoData;
  logo?: string | null;
  signature?: string | null;
  darkMode?: boolean;
}

const MemoPreview: React.FC<MemoPreviewProps> = ({
  memoData,
  logo,
  signature,
  darkMode = true
}) => {
  return (
    <div className={`p-6 max-w-4xl mx-auto ${darkMode ? 'bg-gray-900 text-gray-100' : 'bg-white text-gray-900'} rounded-lg shadow-lg`}>
      {/* Header with Logo */}
      <div className="flex justify-between items-start mb-8">
        {logo && (
          <div className="w-32">
            <img src={logo} alt="Company Logo" className="max-h-16" />
          </div>
        )}
        <div className="text-right">
          <p className="text-sm">Date: {memoData.date}</p>
          <p className="font-bold mt-2">Priority: {memoData.priority}</p>
        </div>
      </div>

      {/* Memo Content */}
      <div className="space-y-6">
        <div>
          <p><strong>To:</strong> {memoData.to}</p>
          {memoData.cc && <p className="mt-1"><strong>CC:</strong> {memoData.cc}</p>}
          <p className="mt-2"><strong>From:</strong> {memoData.from}</p>
          {memoData.department && <p className="mt-1"><strong>Department:</strong> {memoData.department}</p>}
          {memoData.reference && <p className="mt-1"><strong>Reference:</strong> {memoData.reference}</p>}
        </div>

        <div className="mt-6">
          <h2 className="text-xl font-bold mb-4">{memoData.subject}</h2>
          <div className="whitespace-pre-line">
            {memoData.body}
          </div>
        </div>

        {signature && (
          <div className="mt-12">
            <img src={signature} alt="Signature" className="h-20" />
            <p className="mt-2">Sincerely,</p>
            <p>{memoData.from}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MemoPreview;