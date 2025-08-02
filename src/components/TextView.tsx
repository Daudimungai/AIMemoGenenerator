import React, { useState, useEffect } from 'react';
import { Wand2, Loader2, Eye, Edit3 } from 'lucide-react';
import { MemoData } from '../App';

interface TextViewProps {
  memoData: MemoData;
  setMemoData: (data: MemoData) => void;
  onGenerateAI: (field: string) => void;
  isGenerating: boolean;
  darkMode?: boolean;
}

const TextView: React.FC<TextViewProps> = ({ memoData, setMemoData, onGenerateAI, isGenerating, darkMode = true }) => {
  const [textContent, setTextContent] = useState('');
  const [mode, setMode] = useState<'edit' | 'preview'>('edit');

  // Convert memo data to text format
  const memoToText = (data: MemoData): string => {
    return `TO: ${data.to}
FROM: ${data.from}
DATE: ${data.date}
SUBJECT: ${data.subject}
${data.cc ? `CC: ${data.cc}` : ''}
${data.reference ? `REF: ${data.reference}` : ''}
PRIORITY: ${data.priority}
DEPARTMENT: ${data.department}

${data.body}`.trim();
  };

  // Parse text content back to memo data
  const textToMemo = (text: string): Partial<MemoData> => {
    const lines = text.split('\n');
    const data: Partial<MemoData> = {};
    let bodyStartIndex = -1;

    lines.forEach((line, index) => {
      const trimmedLine = line.trim();
      if (trimmedLine.startsWith('TO: ')) {
        data.to = trimmedLine.substring(4);
      } else if (trimmedLine.startsWith('FROM: ')) {
        data.from = trimmedLine.substring(6);
      } else if (trimmedLine.startsWith('DATE: ')) {
        data.date = trimmedLine.substring(6);
      } else if (trimmedLine.startsWith('SUBJECT: ')) {
        data.subject = trimmedLine.substring(9);
      } else if (trimmedLine.startsWith('CC: ')) {
        data.cc = trimmedLine.substring(4);
      } else if (trimmedLine.startsWith('REF: ')) {
        data.reference = trimmedLine.substring(5);
      } else if (trimmedLine.startsWith('PRIORITY: ')) {
        const priority = trimmedLine.substring(10) as MemoData['priority'];
        if (['Low', 'Normal', 'High', 'Urgent'].includes(priority)) {
          data.priority = priority;
        }
      } else if (trimmedLine.startsWith('DEPARTMENT: ')) {
        data.department = trimmedLine.substring(12);
      } else if (trimmedLine === '' && bodyStartIndex === -1 && index > 0) {
        bodyStartIndex = index + 1;
      }
    });

    if (bodyStartIndex !== -1) {
      data.body = lines.slice(bodyStartIndex).join('\n').trim();
    }

    return data;
  };

  // Initialize text content from memo data
  useEffect(() => {
    setTextContent(memoToText(memoData));
  }, []);

  // Update memo data when text content changes
  const handleTextChange = (value: string) => {
    setTextContent(value);
    const parsedData = textToMemo(value);
    setMemoData({ ...memoData, ...parsedData });
  };

  const generateFullMemo = async () => {
    onGenerateAI('body');
    // The actual generation will update memoData, which will trigger useEffect to update textContent
  };

  // Update text content when memo data changes (from AI generation)
  useEffect(() => {
    setTextContent(memoToText(memoData));
  }, [memoData]);

  const formatTextForPreview = (text: string) => {
    return text.split('\n').map((line, index) => {
      const trimmedLine = line.trim();
      if (trimmedLine.startsWith('TO: ') || 
          trimmedLine.startsWith('FROM: ') || 
          trimmedLine.startsWith('DATE: ') || 
          trimmedLine.startsWith('SUBJECT: ') ||
          trimmedLine.startsWith('CC: ') ||
          trimmedLine.startsWith('REF: ') ||
          trimmedLine.startsWith('PRIORITY: ') ||
          trimmedLine.startsWith('DEPARTMENT: ')) {
        return (
          <div key={index} className="mb-1">
            <span className="font-semibold text-slate-700">
              {trimmedLine.split(': ')[0]}:
            </span>
            <span className="ml-2 text-slate-900">
              {trimmedLine.split(': ').slice(1).join(': ')}
            </span>
          </div>
        );
      } else if (trimmedLine === '') {
        return <div key={index} className="h-4" />;
      } else {
        return (
          <div key={index} className="mb-2 text-slate-900 leading-relaxed">
            {line}
          </div>
        );
      }
    });
  };

  return (
    <div className={`backdrop-blur-xl rounded-2xl shadow-2xl border p-6 transition-all duration-300 hover:scale-[1.01] ${
      darkMode 
        ? 'bg-slate-800/50 border-slate-700/50 shadow-purple-500/10' 
        : 'bg-white/80 border-slate-200/50 shadow-blue-500/10'
    }`}>
      <div className="flex items-center justify-between mb-6">
        <h2 className={`text-xl font-semibold transition-colors ${
          darkMode ? 'text-white' : 'text-slate-900'
        }`}>
          Text View
        </h2>
        <div className="flex items-center space-x-2">
          <div className={`flex rounded-xl p-1 transition-all duration-300 ${
            darkMode ? 'bg-slate-700/50' : 'bg-slate-100'
          }`}>
            <button
              onClick={() => setMode('edit')}
              className={`flex items-center space-x-1 px-3 py-1 text-sm font-medium rounded-md transition-colors ${
                mode === 'edit'
                  ? darkMode 
                    ? 'bg-slate-600 text-white shadow-lg' 
                    : 'bg-white text-slate-900 shadow-sm'
                  : darkMode 
                    ? 'text-slate-400 hover:text-slate-200' 
                    : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Edit3 className="h-4 w-4" />
              <span>Edit</span>
            </button>
            <button
              onClick={() => setMode('preview')}
              className={`flex items-center space-x-1 px-3 py-1 text-sm font-medium rounded-md transition-colors ${
                mode === 'preview'
                  ? darkMode 
                    ? 'bg-slate-600 text-white shadow-lg' 
                    : 'bg-white text-slate-900 shadow-sm'
                  : darkMode 
                    ? 'text-slate-400 hover:text-slate-200' 
                    : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Eye className="h-4 w-4" />
              <span>Preview</span>
            </button>
          </div>
          <button
            onClick={generateFullMemo}
            disabled={isGenerating}
            className={`flex items-center space-x-2 px-4 py-2 text-sm font-medium text-white rounded-xl transition-all duration-300 hover:scale-105 disabled:opacity-50 shadow-lg ${
              darkMode 
                ? 'bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 shadow-purple-500/25' 
                : 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 shadow-purple-500/25'
            }`}
          >
            {isGenerating ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Wand2 className="h-4 w-4" />
            )}
            <span>AI Enhance</span>
          </button>
        </div>
      </div>

      {mode === 'edit' ? (
        <div className="space-y-4">
          <div className={`text-sm border rounded-xl p-4 transition-all duration-300 ${
            darkMode 
              ? 'text-slate-300 bg-purple-900/30 border-purple-500/30' 
              : 'text-slate-600 bg-blue-50 border-blue-200'
          }`}>
            <h3 className={`font-medium mb-2 transition-colors ${
              darkMode ? 'text-purple-300' : 'text-blue-900'
            }`}>
              Text Format Guide:
            </h3>
            <div className={`space-y-1 transition-colors ${
              darkMode ? 'text-slate-400' : 'text-blue-800'
            }`}>
              <p>• Start with TO:, FROM:, DATE:, SUBJECT: on separate lines</p>
              <p>• Add CC:, REF:, PRIORITY:, DEPARTMENT: as needed</p>
              <p>• Leave a blank line before the message body</p>
              <p>• Changes automatically sync with the form view</p>
            </div>
          </div>
          
          <textarea
            value={textContent}
            onChange={(e) => handleTextChange(e.target.value)}
            placeholder="Enter your memo in text format..."
            className={`w-full h-96 px-4 py-3 border rounded-xl font-mono text-sm resize-vertical transition-all duration-300 focus:scale-[1.01] ${
              darkMode 
                ? 'bg-slate-700/50 border-slate-600/50 text-white placeholder-slate-400 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 backdrop-blur-sm' 
                : 'bg-white/80 border-slate-300 text-slate-900 placeholder-slate-500 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 backdrop-blur-sm'
            }`}
          />
          
          <div className={`flex items-center justify-between text-xs transition-colors ${
            darkMode ? 'text-slate-400' : 'text-slate-500'
          }`}>
            <span>{textContent.length} characters • {textContent.split(' ').length} words</span>
            <span>Lines: {textContent.split('\n').length}</span>
          </div>
        </div>
      ) : (
        <div className={`min-h-96 p-6 rounded-xl border transition-all duration-300 ${
          darkMode 
            ? 'bg-slate-700/30 border-slate-600/30' 
            : 'bg-slate-50 border-slate-200'
        }`}>
          <div className="max-w-none">
            <div className="space-y-2">
              {formatTextForPreview(textContent)}
            </div>
          </div>
        </div>
      )}

      {/* Quick Templates */}
      <div className="mt-6">
        <div className={`border-t pt-6 transition-colors ${
          darkMode ? 'border-slate-700' : 'border-slate-200'
        }`}>
          <h3 className={`text-sm font-medium mb-3 transition-colors ${
            darkMode ? 'text-white' : 'text-slate-900'
          }`}>
            Quick Templates
          </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {[
            {
              name: 'Meeting Notice',
              template: `TO: All Staff
FROM: [Your Name]
DATE: ${new Date().toISOString().split('T')[0]}
SUBJECT: Team Meeting - [Date]
PRIORITY: Normal
DEPARTMENT: [Department]

This memo serves to notify all team members of an upcoming meeting scheduled for [Date] at [Time] in [Location].

Agenda items will include:
• [Item 1]
• [Item 2]
• [Item 3]

Please confirm your attendance by [Date].`
            },
            {
              name: 'Policy Update',
              template: `TO: All Employees
FROM: [Your Name]
DATE: ${new Date().toISOString().split('T')[0]}
SUBJECT: Policy Update - [Policy Name]
PRIORITY: High
DEPARTMENT: Human Resources

We are implementing updates to our [Policy Name] effective [Date].

Key changes include:
• [Change 1]
• [Change 2]
• [Change 3]

Please review the updated policy document and direct any questions to HR.`
            },
            {
              name: 'Announcement',
              template: `TO: [Recipients]
FROM: [Your Name]
DATE: ${new Date().toISOString().split('T')[0]}
SUBJECT: [Announcement Title]
PRIORITY: Normal
DEPARTMENT: [Department]

We are pleased to announce [announcement details].

This [initiative/change/event] will [benefits/impacts].

For more information, please contact [contact information].`
            },
            {
              name: 'Request for Action',
              template: `TO: [Recipients]
FROM: [Your Name]
DATE: ${new Date().toISOString().split('T')[0]}
SUBJECT: Action Required - [Topic]
PRIORITY: High
DEPARTMENT: [Department]

Your immediate attention is required regarding [topic].

Required actions:
1. [Action 1]
2. [Action 2]
3. [Action 3]

Please complete these actions by [deadline] and confirm completion.`
            }
          ].map((template, index) => (
            <button
              key={index}
              onClick={() => handleTextChange(template.template)}
              className={`text-left p-4 border rounded-xl transition-all duration-300 hover:scale-105 ${
                darkMode 
                  ? 'bg-slate-700/30 border-slate-600/30 hover:border-purple-500/50 hover:bg-purple-900/20' 
                  : 'bg-white border-slate-200 hover:border-blue-300 hover:bg-blue-50'
              }`}
            >
              <div className={`font-medium text-sm transition-colors ${
                darkMode ? 'text-white' : 'text-slate-900'
              }`}>
                {template.name}
              </div>
              <div className={`text-xs mt-1 transition-colors ${
                darkMode ? 'text-slate-400' : 'text-slate-600'
              }`}>
                Click to use this template
              </div>
            </button>
          ))}
        </div>
        </div>
      </div>
    </div>
  );
};

export default TextView;