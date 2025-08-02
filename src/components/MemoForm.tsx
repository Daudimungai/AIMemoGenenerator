import React from 'react';
import { Wand2, Loader2, Calendar, User, Building, AlertTriangle, Sparkles, Zap } from 'lucide-react';
import { MemoData } from '../App';

interface MemoFormProps {
  memoData: MemoData;
  setMemoData: (data: MemoData) => void;
  onGenerateAI: (field: string) => void;
  isGenerating: boolean;
  darkMode?: boolean;
}

const MemoForm: React.FC<MemoFormProps> = ({ memoData, setMemoData, onGenerateAI, isGenerating, darkMode = true }) => {
  const handleInputChange = (field: keyof MemoData, value: string) => {
    setMemoData({ ...memoData, [field]: value });
  };

  const priorityColors = {
    Low: darkMode 
      ? 'bg-green-900/30 text-green-300 border-green-500/30' 
      : 'bg-green-100 text-green-800 border-green-200',
    Normal: darkMode 
      ? 'bg-blue-900/30 text-blue-300 border-blue-500/30' 
      : 'bg-blue-100 text-blue-800 border-blue-200',
    High: darkMode 
      ? 'bg-yellow-900/30 text-yellow-300 border-yellow-500/30' 
      : 'bg-yellow-100 text-yellow-800 border-yellow-200',
    Urgent: darkMode 
      ? 'bg-red-900/30 text-red-300 border-red-500/30' 
      : 'bg-red-100 text-red-800 border-red-200'
  };

  return (
    <div className={`backdrop-blur-xl rounded-2xl shadow-2xl border p-6 transition-all duration-300 hover:scale-[1.01] ${
      darkMode 
        ? 'bg-slate-800/50 border-slate-700/50 shadow-purple-500/10' 
        : 'bg-white/80 border-slate-200/50 shadow-blue-500/10'
    }`}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className={`p-2 rounded-xl ${
            darkMode 
              ? 'bg-gradient-to-r from-purple-600/20 to-blue-600/20' 
              : 'bg-gradient-to-r from-blue-100 to-indigo-100'
          }`}>
            <Sparkles className={`h-5 w-5 ${
              darkMode ? 'text-purple-400' : 'text-blue-600'
            }`} />
          </div>
          <h2 className={`text-xl font-semibold transition-colors ${
            darkMode ? 'text-white' : 'text-slate-900'
          }`}>
            Memo Details
          </h2>
        </div>
        <div className={`px-4 py-2 rounded-full text-xs font-medium border backdrop-blur-sm ${priorityColors[memoData.priority]}`}>
          <div className="flex items-center space-x-1">
            <AlertTriangle className="h-3 w-3" />
            <span>{memoData.priority}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Recipient */}
        <div className="space-y-2">
          <label className={`flex items-center space-x-2 text-sm font-medium transition-colors ${
            darkMode ? 'text-slate-300' : 'text-slate-700'
          }`}>
            <User className={`h-4 w-4 ${darkMode ? 'text-purple-400' : 'text-blue-500'}`} />
            <span>To *</span>
          </label>
          <input
            type="text"
            value={memoData.to}
            onChange={(e) => handleInputChange('to', e.target.value)}
            placeholder="Recipient name or department"
            className={`w-full px-4 py-3 border rounded-xl transition-all duration-300 focus:scale-[1.02] ${
              darkMode 
                ? 'bg-slate-700/50 border-slate-600/50 text-white placeholder-slate-400 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 backdrop-blur-sm' 
                : 'bg-white/80 border-slate-300 text-slate-900 placeholder-slate-500 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 backdrop-blur-sm'
            }`}
            required
          />
        </div>

        {/* Sender */}
        <div className="space-y-2">
          <label className={`flex items-center space-x-2 text-sm font-medium transition-colors ${
            darkMode ? 'text-slate-300' : 'text-slate-700'
          }`}>
            <User className={`h-4 w-4 ${darkMode ? 'text-purple-400' : 'text-blue-500'}`} />
            <span>From *</span>
          </label>
          <input
            type="text"
            value={memoData.from}
            onChange={(e) => handleInputChange('from', e.target.value)}
            placeholder="Your name and title"
            className={`w-full px-4 py-3 border rounded-xl transition-all duration-300 focus:scale-[1.02] ${
              darkMode 
                ? 'bg-slate-700/50 border-slate-600/50 text-white placeholder-slate-400 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 backdrop-blur-sm' 
                : 'bg-white/80 border-slate-300 text-slate-900 placeholder-slate-500 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 backdrop-blur-sm'
            }`}
            required
          />
        </div>

        {/* Date */}
        <div className="space-y-2">
          <label className={`flex items-center space-x-2 text-sm font-medium transition-colors ${
            darkMode ? 'text-slate-300' : 'text-slate-700'
          }`}>
            <Calendar className={`h-4 w-4 ${darkMode ? 'text-purple-400' : 'text-blue-500'}`} />
            <span>Date *</span>
          </label>
          <input
            type="date"
            value={memoData.date}
            onChange={(e) => handleInputChange('date', e.target.value)}
            className={`w-full px-4 py-3 border rounded-xl transition-all duration-300 focus:scale-[1.02] ${
              darkMode 
                ? 'bg-slate-700/50 border-slate-600/50 text-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500 backdrop-blur-sm' 
                : 'bg-white/80 border-slate-300 text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 backdrop-blur-sm'
            }`}
            required
          />
        </div>

        {/* Department */}
        <div className="space-y-2">
          <label className={`flex items-center space-x-2 text-sm font-medium transition-colors ${
            darkMode ? 'text-slate-300' : 'text-slate-700'
          }`}>
            <Building className={`h-4 w-4 ${darkMode ? 'text-purple-400' : 'text-blue-500'}`} />
            <span>Department</span>
          </label>
          <select
            value={memoData.department}
            onChange={(e) => handleInputChange('department', e.target.value)}
            className={`w-full px-4 py-3 border rounded-xl transition-all duration-300 focus:scale-[1.02] ${
              darkMode 
                ? 'bg-slate-700/50 border-slate-600/50 text-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500 backdrop-blur-sm' 
                : 'bg-white/80 border-slate-300 text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 backdrop-blur-sm'
            }`}
          >
            <option value="">Select Department</option>
            <option value="Human Resources">Human Resources</option>
            <option value="Finance">Finance</option>
            <option value="Operations">Operations</option>
            <option value="Marketing">Marketing</option>
            <option value="IT">Information Technology</option>
            <option value="Legal">Legal</option>
            <option value="Administration">Administration</option>
          </select>
        </div>

        {/* Priority */}
        <div className="space-y-2">
          <label className={`flex items-center space-x-2 text-sm font-medium transition-colors ${
            darkMode ? 'text-slate-300' : 'text-slate-700'
          }`}>
            <AlertTriangle className={`h-4 w-4 ${darkMode ? 'text-purple-400' : 'text-blue-500'}`} />
            <span>Priority</span>
          </label>
          <select
            value={memoData.priority}
            onChange={(e) => handleInputChange('priority', e.target.value as MemoData['priority'])}
            className={`w-full px-4 py-3 border rounded-xl transition-all duration-300 focus:scale-[1.02] ${
              darkMode 
                ? 'bg-slate-700/50 border-slate-600/50 text-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500 backdrop-blur-sm' 
                : 'bg-white/80 border-slate-300 text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 backdrop-blur-sm'
            }`}
          >
            <option value="Low">Low</option>
            <option value="Normal">Normal</option>
            <option value="High">High</option>
            <option value="Urgent">Urgent</option>
          </select>
        </div>

        {/* CC */}
        <div className="space-y-2">
          <label className={`text-sm font-medium transition-colors ${
            darkMode ? 'text-slate-300' : 'text-slate-700'
          }`}>
            CC (Optional)
          </label>
          <input
            type="text"
            value={memoData.cc || ''}
            onChange={(e) => handleInputChange('cc', e.target.value)}
            placeholder="Carbon copy recipients"
            className={`w-full px-4 py-3 border rounded-xl transition-all duration-300 focus:scale-[1.02] ${
              darkMode 
                ? 'bg-slate-700/50 border-slate-600/50 text-white placeholder-slate-400 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 backdrop-blur-sm' 
                : 'bg-white/80 border-slate-300 text-slate-900 placeholder-slate-500 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 backdrop-blur-sm'
            }`}
          />
        </div>
      </div>

      {/* Reference */}
      <div className="mt-6 space-y-2">
        <label className={`text-sm font-medium transition-colors ${
          darkMode ? 'text-slate-300' : 'text-slate-700'
        }`}>
          Reference Number (Optional)
        </label>
        <input
          type="text"
          value={memoData.reference || ''}
          onChange={(e) => handleInputChange('reference', e.target.value)}
          placeholder="e.g., REF-2024-001"
          className={`w-full px-4 py-3 border rounded-xl transition-all duration-300 focus:scale-[1.02] ${
            darkMode 
              ? 'bg-slate-700/50 border-slate-600/50 text-white placeholder-slate-400 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 backdrop-blur-sm' 
              : 'bg-white/80 border-slate-300 text-slate-900 placeholder-slate-500 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 backdrop-blur-sm'
          }`}
        />
      </div>

      {/* Subject */}
      <div className="mt-6 space-y-2">
        <div className="flex items-center justify-between">
          <label className={`text-sm font-medium transition-colors ${
            darkMode ? 'text-slate-300' : 'text-slate-700'
          }`}>
            Subject *
          </label>
          <button
            onClick={() => onGenerateAI('subject')}
            disabled={isGenerating}
            className={`flex items-center space-x-2 px-3 py-2 text-xs font-medium rounded-xl transition-all duration-300 hover:scale-105 disabled:opacity-50 shadow-lg ${
              darkMode 
                ? 'text-purple-300 bg-purple-900/50 hover:bg-purple-800/50 shadow-purple-500/25 border border-purple-500/20' 
                : 'text-purple-700 bg-purple-100 hover:bg-purple-200 shadow-purple-500/25'
            }`}
          >
            {isGenerating ? (
              <Loader2 className="h-3 w-3 animate-spin" />
            ) : (
              <Wand2 className="h-3 w-3" />
            )}
            <span>AI Generate</span>
          </button>
        </div>
        <input
          type="text"
          value={memoData.subject}
          onChange={(e) => handleInputChange('subject', e.target.value)}
          placeholder="Brief description of the memo topic"
          className={`w-full px-4 py-3 border rounded-xl transition-all duration-300 focus:scale-[1.02] ${
            darkMode 
              ? 'bg-slate-700/50 border-slate-600/50 text-white placeholder-slate-400 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 backdrop-blur-sm' 
              : 'bg-white/80 border-slate-300 text-slate-900 placeholder-slate-500 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 backdrop-blur-sm'
          }`}
          required
        />
      </div>

      {/* Body */}
      <div className="mt-6 space-y-2">
        <div className="flex items-center justify-between">
          <label className={`text-sm font-medium transition-colors ${
            darkMode ? 'text-slate-300' : 'text-slate-700'
          }`}>
            Message Body *
          </label>
          <button
            onClick={() => onGenerateAI('body')}
            disabled={isGenerating}
            className={`flex items-center space-x-2 px-3 py-2 text-xs font-medium rounded-xl transition-all duration-300 hover:scale-105 disabled:opacity-50 shadow-lg ${
              darkMode 
                ? 'text-purple-300 bg-purple-900/50 hover:bg-purple-800/50 shadow-purple-500/25 border border-purple-500/20' 
                : 'text-purple-700 bg-purple-100 hover:bg-purple-200 shadow-purple-500/25'
            }`}
          >
            {isGenerating ? (
              <Loader2 className="h-3 w-3 animate-spin" />
            ) : (
              <Wand2 className="h-3 w-3" />
            )}
            <span>AI Generate</span>
          </button>
        </div>
        <textarea
          value={memoData.body}
          onChange={(e) => handleInputChange('body', e.target.value)}
          placeholder="Enter the main content of your memo..."
          rows={8}
          className={`w-full px-4 py-3 border rounded-xl transition-all duration-300 focus:scale-[1.01] resize-vertical ${
            darkMode 
              ? 'bg-slate-700/50 border-slate-600/50 text-white placeholder-slate-400 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 backdrop-blur-sm' 
              : 'bg-white/80 border-slate-300 text-slate-900 placeholder-slate-500 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 backdrop-blur-sm'
          }`}
          required
        />
        <p className={`text-xs transition-colors ${
          darkMode ? 'text-slate-400' : 'text-slate-500'
        }`}>
          {memoData.body.length} characters • {memoData.body.split(' ').length} words
        </p>
      </div>

      {/* Quick Actions */}
      <div className="mt-6 flex flex-wrap gap-2">
        <button
          onClick={() => handleInputChange('body', memoData.body + '\n\nThank you for your attention to this matter.')}
          className={`px-3 py-2 text-xs font-medium rounded-lg transition-all duration-300 hover:scale-105 ${
            darkMode 
              ? 'text-slate-300 bg-slate-700/50 hover:bg-slate-600/50 border border-slate-600/30' 
              : 'text-slate-600 bg-slate-100 hover:bg-slate-200'
          }`}
        >
          + Add Closing
        </button>
        <button
          onClick={() => handleInputChange('body', 'Please find attached the relevant documentation.\n\n' + memoData.body)}
          className={`px-3 py-2 text-xs font-medium rounded-lg transition-all duration-300 hover:scale-105 ${
            darkMode 
              ? 'text-slate-300 bg-slate-700/50 hover:bg-slate-600/50 border border-slate-600/30' 
              : 'text-slate-600 bg-slate-100 hover:bg-slate-200'
          }`}
        >
          + Add Attachment Note
        </button>
        <button
          onClick={() => handleInputChange('body', memoData.body + '\n\nPlease confirm receipt of this memo by [DATE].')}
          className={`px-3 py-2 text-xs font-medium rounded-lg transition-all duration-300 hover:scale-105 ${
            darkMode 
              ? 'text-slate-300 bg-slate-700/50 hover:bg-slate-600/50 border border-slate-600/30' 
              : 'text-slate-600 bg-slate-100 hover:bg-slate-200'
          }`}
        >
          + Add Confirmation Request
        </button>
      </div>
    </div>
  );
};

export default MemoForm;