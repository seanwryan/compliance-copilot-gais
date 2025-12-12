import React, { useState } from 'react';
import { X, UploadCloud, FileText, Check, Loader2, AlertCircle } from 'lucide-react';
import { Button } from '../ui/Button';
import { api } from '../../lib/api';
import { useToast } from '../ui/Toast';

interface CustomTemplateUploadModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  projectId: string;
  projectName: string;
  onUploadSuccess?: () => void;
}

export const CustomTemplateUploadModal: React.FC<CustomTemplateUploadModalProps> = ({
  open,
  onOpenChange,
  projectId,
  projectName,
  onUploadSuccess,
}) => {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [success, setSuccess] = useState(false);
  const { addToast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      if (selectedFile.type !== 'application/pdf') {
        addToast('Only PDF files are allowed.', 'error');
        return;
      }
      setFile(selectedFile);
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    setUploading(true);

    try {
      await api.jobs.uploadTemplate(projectId, file);
      setSuccess(true);
      if (onUploadSuccess) onUploadSuccess();
      setTimeout(() => {
        onOpenChange(false);
        setSuccess(false); // Reset for next time
        setFile(null);
      }, 1500);
    } catch (err) {
      addToast('Failed to upload template. Please try again.', 'error');
    } finally {
      setUploading(false);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => onOpenChange(false)}></div>
      
      <div className="relative bg-white rounded-xl shadow-2xl max-w-lg w-full overflow-hidden flex flex-col">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">Upload Custom Template</h3>
            <p className="text-xs text-slate-500">For {projectName}</p>
          </div>
          <button onClick={() => onOpenChange(false)} className="text-slate-400 hover:text-slate-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {success ? (
            <div className="flex flex-col items-center justify-center py-8 text-green-600">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-3">
                <Check className="w-6 h-6" />
              </div>
              <p className="font-medium">Template Uploaded Successfully</p>
            </div>
          ) : (
            <div className="space-y-4">
               <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 flex flex-col items-center justify-center text-center hover:bg-slate-50 transition-colors cursor-pointer relative">
                <input 
                  type="file" 
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  onChange={handleFileChange}
                  accept=".pdf"
                  disabled={uploading}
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
                    <p className="text-xs text-slate-500 mt-1">PDF only</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {!success && (
          <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex justify-end gap-3">
            <Button variant="ghost" onClick={() => onOpenChange(false)} disabled={uploading}>Cancel</Button>
            <Button onClick={handleUpload} disabled={!file || uploading}>
              {uploading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  Uploading...
                </>
              ) : (
                'Upload Template'
              )}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};