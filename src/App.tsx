import React, { useState, useRef } from 'react';
import { 
  FileText, 
  Upload, 
  Printer, 
  Wand2, 
  Eye, 
  Edit3, 
  Download, 
  Sparkles, 
  Zap, 
  Moon, 
  Sun 
} from 'lucide-react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { generatePDF } from './utils/pdfGenerator';
import MemoForm from './components/MemoForm';
import MemoPreview from './components/MemoPreview';
import TextView from './components/TextView';

export interface MemoData {
  to: string;
  from: string;
  date: string;
  subject: string;
  body: string;
  cc?: string;
  priority: 'Low' | 'Normal' | 'High' | 'Urgent';
  department: string;
  reference?: string;
}

function App() {
  const [viewMode, setViewMode] = useState<'form' | 'text' | 'preview'>('form');
  const [darkMode, setDarkMode] = useState(true);
  const [memoData, setMemoData] = useState<MemoData>({
    to: '',
    from: '',
    date: new Date().toISOString().split('T')[0],
    subject: '',
    body: '',
    cc: '',
    priority: 'Normal',
    department: '',
    reference: ''
  });
  const [logo, setLogo] = useState<string | null>(null);
  const [signature, setSignature] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const signatureInputRef = useRef<HTMLInputElement>(null);
  const memoPreviewRef = useRef<HTMLDivElement>(null);

  // Handle file upload with proper error handling and feedback
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>, type: 'logo' | 'signature') => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        if (type === 'logo') {
          setLogo(result);
        } else {
          setSignature(result);
        }
      };
      reader.onerror = () => {
        console.error('Error reading file');
        alert('Error reading file. Please try again.');
      };
      reader.readAsDataURL(file);
    }
    
    // Reset the input value to allow re-uploading the same file
    if (event.target) {
      event.target.value = '';
    }
  };

  const generateAIContent = async (field: string) => {
    setIsGenerating(true);
    // Simulate AI generation
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const suggestions = {
      subject: [
        'Monthly Performance Review - Action Required',
        'Policy Update Notification - Effective Immediately',
        'Team Meeting Schedule - Q1 Planning',
        'Budget Allocation Review - Department Input Needed'
      ],
      body: [
        'This memo serves to inform all relevant stakeholders about the upcoming changes to our operational procedures. Please review the attached documentation and provide feedback by the specified deadline.\n\nYour prompt attention to this matter is greatly appreciated.',
        'We are pleased to announce the implementation of new efficiency measures that will streamline our workflow processes. These changes will take effect at the beginning of next quarter.\n\nPlease contact the HR department if you have any questions or concerns.',
        'Following our recent assessment, we have identified several areas for improvement in our current systems. This memo outlines the proposed solutions and timeline for implementation.\n\nWe encourage all team members to actively participate in this transition.',
      ]
    };

    const randomSuggestion = suggestions[field as keyof typeof suggestions];
    if (randomSuggestion) {
      const selected = randomSuggestion[Math.floor(Math.random() * randomSuggestion.length)];
      setMemoData(prev => ({ ...prev, [field]: selected }));
    }
    setIsGenerating(false);
  };

  const generateAILogo = () => {
    // Simulate AI logo generation with a placeholder
    const colors = ['#2563EB', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    
    const svgLogo = `data:image/svg+xml,${encodeURIComponent(`
      <svg width="120" height="60" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="60" fill="${color}" rx="8"/>
        <text x="60" y="35" text-anchor="middle" fill="white" font-family="Arial, sans-serif" font-size="16" font-weight="bold">COMPANY</text>
      </svg>
    `)}`;
    
    setLogo(svgLogo);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = async () => {
    if (!memoPreviewRef.current) return;
    
    try {
      const dateStr = memoData.date || new Date().toISOString().split('T')[0];
      const subjectStr = memoData.subject 
        ? memoData.subject.replace(/[^a-z0-9]/gi, '_').toLowerCase() 
        : 'memo';
      const fileName = `memo_${dateStr}_${subjectStr}.pdf`;
      
      await generatePDF(memoPreviewRef.current, fileName);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF. Please try again.');
    }
  };

  const handleExport = () => {
    const element = document.createElement('a');
    const content = `
MEMORANDUM

TO: ${memoData.to}
FROM: ${memoData.from}
DATE: ${memoData.date}
SUBJECT: ${memoData.subject}
${memoData.cc ? `CC: ${memoData.cc}` : ''}
${memoData.reference ? `REF: ${memoData.reference}` : ''}
PRIORITY: ${memoData.priority}
DEPARTMENT: ${memoData.department}

${memoData.body}
    `.trim();
    
    const file = new Blob([content], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `memo-${memoData.subject.replace(/\s+/g, '-').toLowerCase()}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  // Handle logo upload click
  const handleLogoUploadClick = () => {
    fileInputRef.current?.click();
  };

  // Handle signature upload click
  const handleSignatureUploadClick = () => {
    signatureInputRef.current?.click();
  };

  return (
    <div className={`min-h-screen transition-all duration-500 ${
      darkMode 
        ? 'bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900' 
        : 'bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50'
    }`}>
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute -top-40 -right-40 w-80 h-80 rounded-full opacity-20 blur-3xl animate-pulse ${
          darkMode ? 'bg-purple-500' : 'bg-blue-400'
        }`}></div>
        <div className={`absolute -bottom-40 -left-40 w-80 h-80 rounded-full opacity-20 blur-3xl animate-pulse delay-1000 ${
          darkMode ? 'bg-blue-500' : 'bg-purple-400'
        }`}></div>
        <div className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-10 blur-3xl animate-pulse delay-500 ${
          darkMode ? 'bg-indigo-500' : 'bg-pink-400'
        }`}></div>
      </div>

      {/* Header */}
      <header className={`backdrop-blur-xl border-b transition-all duration-300 ${
        darkMode 
          ? 'bg-slate-900/80 border-slate-700/50 shadow-2xl shadow-purple-500/10' 
          : 'bg-white/80 border-slate-200/50 shadow-xl shadow-blue-500/10'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className={`p-2 rounded-xl shadow-lg transition-all duration-300 hover:scale-110 ${
                darkMode 
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 shadow-purple-500/25' 
                  : 'bg-gradient-to-r from-blue-600 to-indigo-600 shadow-blue-500/25'
              }`}>
                <FileText className="h-6 w-6 text-white drop-shadow-sm" />
              </div>
              <div>
                <h1 className={`text-xl font-bold transition-colors ${
                  darkMode ? 'text-white' : 'text-slate-900'
                }`}>
                  AI Memo Generator
                </h1>
                <p className={`text-sm transition-colors ${
                  darkMode ? 'text-slate-300' : 'text-slate-600'
                }`}>
                  Professional memo creation made simple
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`p-2 rounded-lg transition-all duration-300 hover:scale-110 ${
                  darkMode 
                    ? 'bg-slate-800/50 hover:bg-slate-700/50 text-yellow-400' 
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                }`}
              >
                {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
              
              <button
                onClick={generateAILogo}
                className={`flex items-center space-x-2 px-4 py-2 text-sm font-medium rounded-xl transition-all duration-300 hover:scale-105 shadow-lg ${
                  darkMode 
                    ? 'text-purple-300 bg-purple-900/50 hover:bg-purple-800/50 shadow-purple-500/25 border border-purple-500/20' 
                    : 'text-purple-700 bg-purple-100 hover:bg-purple-200 shadow-purple-500/25'
                }`}
              >
                <Sparkles className="h-4 w-4" />
                <span>Generate Logo</span>
              </button>
              
              <button
                onClick={handleLogoUploadClick}
                className={`flex items-center space-x-2 px-4 py-2 text-sm font-medium rounded-xl transition-all duration-300 hover:scale-105 shadow-lg ${
                  darkMode 
                    ? 'text-slate-300 bg-slate-800/50 hover:bg-slate-700/50 shadow-slate-500/25 border border-slate-600/20' 
                    : 'text-slate-700 bg-slate-100 hover:bg-slate-200 shadow-slate-500/25'
                }`}
              >
                <Upload className="h-4 w-4" />
                <span>Upload Logo</span>
              </button>
              
              <button
                onClick={handleSignatureUploadClick}
                className={`flex items-center space-x-2 px-4 py-2 text-sm font-medium rounded-xl transition-all duration-300 hover:scale-105 shadow-lg ${
                  darkMode 
                    ? 'text-slate-300 bg-slate-800/50 hover:bg-slate-700/50 shadow-slate-500/25 border border-slate-600/20' 
                    : 'text-slate-700 bg-slate-100 hover:bg-slate-200 shadow-slate-500/25'
                }`}
              >
                <Upload className="h-4 w-4" />
                <span>Upload Signature</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className={`backdrop-blur-xl border-b transition-all duration-300 ${
        darkMode 
          ? 'bg-slate-900/60 border-slate-700/30' 
          : 'bg-white/60 border-slate-200/30'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex space-x-8" aria-label="Tabs">
            {[
              { key: 'form', label: 'Form View', icon: Edit3 },
              { key: 'text', label: 'Text View', icon: FileText },
              { key: 'preview', label: 'Preview', icon: Eye }
            ].map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setViewMode(key as any)}
                className={`group relative ${
                  viewMode === key
                    ? darkMode 
                      ? 'text-purple-400' 
                      : 'text-blue-600'
                    : darkMode 
                      ? 'text-slate-400 hover:text-slate-200' 
                      : 'text-slate-500 hover:text-slate-700'
                } whitespace-nowrap py-4 px-1 font-medium text-sm flex items-center space-x-2 transition-all duration-300 hover:scale-105`}
              >
                <Icon className="h-4 w-4" />
                <span>{label}</span>
                {viewMode === key && (
                  <div className={`absolute bottom-0 left-0 right-0 h-0.5 rounded-full ${
                    darkMode 
                      ? 'bg-gradient-to-r from-purple-500 to-blue-500' 
                      : 'bg-gradient-to-r from-blue-500 to-indigo-500'
                  }`}></div>
                )}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Input Section */}
          <div className="lg:col-span-2">
            {viewMode === 'form' && (
              <MemoForm
                memoData={memoData}
                setMemoData={setMemoData}
                onGenerateAI={generateAIContent}
                isGenerating={isGenerating}
              />
            )}
            
            {viewMode === 'text' && (
              <TextView
                memoData={memoData}
                setMemoData={setMemoData}
                onGenerateAI={generateAIContent}
                isGenerating={isGenerating}
              />
            )}
            
            {viewMode === 'preview' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-slate-900">Memo Preview</h2>
                  <div className="flex space-x-2">
                    <button
                      onClick={handleDownloadPDF}
                      className={`flex items-center space-x-2 px-4 py-2 text-sm font-medium rounded-xl transition-all duration-300 hover:scale-105 shadow-lg ${
                        darkMode 
                          ? 'text-slate-300 bg-slate-800/50 hover:bg-slate-700/50 shadow-slate-500/25 border border-slate-600/20' 
                          : 'text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 shadow-slate-500/25'
                      }`}
                    >
                      <Download className="h-4 w-4" />
                      <span>Download PDF</span>
                    </button>
                    <button
                      onClick={handlePrint}
                      className={`flex items-center space-x-2 px-4 py-2 text-sm font-medium text-white rounded-xl transition-all duration-300 hover:scale-105 shadow-lg ${
                        darkMode 
                          ? 'bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 shadow-purple-500/25' 
                          : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-blue-500/25'
                      }`}
                    >
                      <Printer className="h-4 w-4" />
                      <span>Print</span>
                    </button>
                  </div>
                </div>
                <div ref={memoPreviewRef}>
                  <MemoPreview
                    memoData={memoData}
                    logo={logo}
                    signature={signature}
                    darkMode={false}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Side Panel */}
          <div className="space-y-6">
            {/* Logo Section */}
            <div className={`backdrop-blur-xl rounded-2xl shadow-2xl border p-6 transition-all duration-300 hover:scale-[1.02] ${
              darkMode 
                ? 'bg-slate-800/50 border-slate-700/50 shadow-purple-500/10' 
                : 'bg-white/80 border-slate-200/50 shadow-blue-500/10'
            }`}>
              <h3 className={`text-lg font-semibold mb-4 transition-colors ${
                darkMode ? 'text-white' : 'text-slate-900'
              }`}>
                Company Logo
              </h3>
              {logo ? (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-800">
                    <img src={logo} alt="Company Logo" className="max-h-20 object-contain mx-auto" />
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={handleLogoUploadClick}
                      className={`text-sm font-medium transition-all duration-300 hover:scale-105 ${
                        darkMode ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'
                      }`}
                    >
                      Change Logo
                    </button>
                    <span className={darkMode ? 'text-slate-600' : 'text-slate-300'}>|</span>
                    <button
                      onClick={() => setLogo(null)}
                      className={`text-sm font-medium transition-all duration-300 hover:scale-105 ${
                        darkMode ? 'text-red-400 hover:text-red-300' : 'text-red-600 hover:text-red-700'
                      }`}
                    >
                      Remove Logo
                    </button>
                  </div>
                </div>
              ) : (
                <div className={`text-center py-8 border-2 border-dashed rounded-xl transition-all duration-300 hover:scale-105 ${
                  darkMode 
                    ? 'border-slate-600 bg-slate-700/20 hover:border-slate-500' 
                    : 'border-slate-300 bg-slate-50 hover:border-slate-400'
                }`}>
                  <Upload className={`h-8 w-8 mx-auto mb-2 transition-colors ${
                    darkMode ? 'text-slate-500' : 'text-slate-400'
                  }`} />
                  <p className={`text-sm transition-colors ${
                    darkMode ? 'text-slate-400' : 'text-slate-600'
                  }`}>
                    No logo uploaded
                  </p>
                </div>
              )}
            </div>

            {/* Signature Section */}
            <div className={`backdrop-blur-xl rounded-2xl shadow-2xl border p-6 transition-all duration-300 hover:scale-[1.02] ${
              darkMode 
                ? 'bg-slate-800/50 border-slate-700/50 shadow-purple-500/10' 
                : 'bg-white/80 border-slate-200/50 shadow-blue-500/10'
            }`}>
              <h3 className={`text-lg font-semibold mb-4 transition-colors ${
                darkMode ? 'text-white' : 'text-slate-900'
              }`}>
                Signature
              </h3>
              {signature ? (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-800">
                    <img src={signature} alt="Signature" className="max-h-16 object-contain mx-auto" />
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={handleSignatureUploadClick}
                      className={`text-sm font-medium transition-all duration-300 hover:scale-105 ${
                        darkMode ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'
                      }`}
                    >
                      Change Signature
                    </button>
                    <span className={darkMode ? 'text-slate-600' : 'text-slate-300'}>|</span>
                    <button
                      onClick={() => setSignature(null)}
                      className={`text-sm font-medium transition-all duration-300 hover:scale-105 ${
                        darkMode ? 'text-red-400 hover:text-red-300' : 'text-red-600 hover:text-red-700'
                      }`}
                    >
                      Remove Signature
                    </button>
                  </div>
                </div>
              ) : (
                <div className={`text-center py-8 border-2 border-dashed rounded-xl transition-all duration-300 hover:scale-105 ${
                  darkMode 
                    ? 'border-slate-600 bg-slate-700/20 hover:border-slate-500' 
                    : 'border-slate-300 bg-slate-50 hover:border-slate-400'
                }`}>
                  <Upload className={`h-8 w-8 mx-auto mb-2 transition-colors ${
                    darkMode ? 'text-slate-500' : 'text-slate-400'
                  }`} />
                  <p className={`text-sm transition-colors ${
                    darkMode ? 'text-slate-400' : 'text-slate-600'
                  }`}>
                    No signature uploaded
                  </p>
                </div>
              )}
            </div>

            {/* Quick Tips */}
            <div className={`rounded-2xl border p-6 transition-all duration-300 hover:scale-[1.02] ${
              darkMode 
                ? 'bg-gradient-to-br from-purple-900/50 to-blue-900/50 border-purple-500/20 shadow-2xl shadow-purple-500/10' 
                : 'bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200 shadow-xl shadow-blue-500/10'
            }`}>
              <div className="flex items-center space-x-2 mb-4">
                <Zap className={`h-5 w-5 ${darkMode ? 'text-purple-400' : 'text-blue-600'}`} />
                <h3 className={`text-lg font-semibold transition-colors ${
                  darkMode ? 'text-white' : 'text-blue-900'
                }`}>
                  Quick Tips
                </h3>
              </div>
              <ul className={`space-y-3 text-sm ${
                darkMode ? 'text-slate-300' : 'text-blue-800'
              }`}>
                <li>• Use the AI button to generate professional content</li>
                <li>• Upload your company logo for branding</li>
                <li>• Add a signature for authenticity</li>
                <li>• Preview before printing for best results</li>
                <li>• Export as text file for sharing</li>
              </ul>
            </div>
          </div>
        </div>
      </main>

      {/* Hidden file inputs */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={(e) => handleFileUpload(e, 'logo')}
        accept="image/*"
        className="hidden"
      />
      <input
        type="file"
        ref={signatureInputRef}
        onChange={(e) => handleFileUpload(e, 'signature')}
        accept="image/*"
        className="hidden"
      />
    </div>
  );
}

export default App;