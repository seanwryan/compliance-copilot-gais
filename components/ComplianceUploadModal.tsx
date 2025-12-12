import React, { useState } from 'react';
import { X, UploadCloud, FileText, Check, Loader2 } from 'lucide-react';
import { Button } from './ui/Button';
import { ComplianceIssue } from '../types';
import { analyzeDocument } from '../services/geminiService';

interface ComplianceUploadModalProps {
  issue: ComplianceIssue;
  onClose: () => void;
  onResolve: (id: string) => void;
}

export const ComplianceUploadModal: React.FC<ComplianceUploadModalProps> = ({ issue, onClose, onResolve }) => {
  const [file, setFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<string | null>(null);
  const [step, setStep] = useState<'upload' | 'analyzing' | 'confirm'>('upload');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = async () => {
    if (!file) return;
    
    setStep('analyzing');
    setIsAnalyzing(true);

    // Convert to base64 for Gemini
    const reader = new FileReader();
    reader.onloadend = async () => {
        const base64String = (reader.result as string).split(',')[1];
        const result = await analyzeDocument(base64String, file.type);
        setAnalysisResult(result);
        setIsAnalyzing(false);
        setStep('confirm');
    };
    reader.readAsDataURL(file);
  };

  const handleConfirm = () => {
    onResolve(issue.id);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={onClose}></div>
      
      <div className="relative bg-white rounded-xl shadow-2xl max-w-lg w-full overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">Resolve Compliance Issue</h3>
            <p className="text-xs text-slate-500">{issue.description}</p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 flex-1 overflow-y-auto">
          {step === 'upload' && (
            <div className="space-y-6">
              <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 flex flex-col items-center justify-center text-center hover:bg-slate-50 transition-colors cursor-pointer relative">
                <input 
                  type="file" 
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  onChange={handleFileChange}
                  accept=".pdf,.jpg,.png"
                />
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-3">
                   {file ? <FileText className="w-6 h-6" /> : <UploadCloud className="w-6 h-6" />}
                </div>
                {file ? (
                   <div>
                     <p className="text-sm font-medium text-slate-900">{file.name}</p>
                     <p className="text-xs text-slate-500">{(file.size / 1024).toFixed(0)} KB</p>
                     <button onClick={(e) => { e.preventDefault(); setFile(null); }} className="mt-2 text-xs text-red-500 hover:underline">Remove</button>
                   </div>
                ) : (
                  <div>
                    <p className="text-sm font-medium text-slate-900">Click to upload or drag and drop</p>
                    <p className="text-xs text-slate-500 mt-1">PDF, PNG, JPG up to 10MB</p>
                  </div>
                )}
              </div>
              
              <div className="bg-blue-50 rounded-lg p-3 text-sm text-blue-800">
                <p className="font-semibold mb-1">AI Verification</p>
                <p className="text-xs opacity-90">
                  Our system will automatically scan your document to verify dates, amounts, and signatures against the project requirements.
                </p>
              </div>
            </div>
          )}

          {step === 'analyzing' && (
            <div className="py-12 flex flex-col items-center text-center">
              <Loader2 className="w-12 h-12 text-blue-600 animate-spin mb-4" />
              <h4 className="text-lg font-medium text-slate-900">Analyzing Document...</h4>
              <p className="text-sm text-slate-500 max-w-xs mt-2">Checking expiration dates, coverage limits, and required signatures.</p>
            </div>
          )}

          {step === 'confirm' && (
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 bg-green-50 text-green-700 rounded-lg border border-green-200">
                <Check className="w-5 h-5 shrink-0" />
                <span className="font-medium text-sm">Document Verified Successfully</span>
              </div>
              
              <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 text-sm">
                <h5 className="font-semibold text-slate-900 mb-2">Analysis Summary</h5>
                <p className="text-slate-600 leading-relaxed whitespace-pre-wrap">
                  {analysisResult}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex justify-end gap-3">
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          {step === 'upload' && (
            <Button disabled={!file} onClick={handleSubmit}>Analyze & Submit</Button>
          )}
          {step === 'confirm' && (
            <Button onClick={handleConfirm}>Confirm & Close</Button>
          )}
        </div>
      </div>
    </div>
  );
};